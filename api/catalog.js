import fs from 'fs';
import path from 'path';

const LOCAL_FILE = path.join(process.cwd(), 'data', 'live-catalog.json');
const BLOB_PATH = 'leo3d-catalog.json';
const ADMIN_PIN = process.env.ADMIN_PIN || '7781';
const MAX_BYTES = 4_000_000;

const blobConfigured = () =>
  Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

const cleanPhoto = (src) => {
  if (typeof src !== 'string') return undefined;
  const trimmed = src.trim();
  if (!trimmed || trimmed.startsWith('blob:')) return undefined;
  return trimmed;
};

const cleanCatalog = (products) => {
  if (!Array.isArray(products) || products.length > 80) {
    const error = new Error('Invalid catalog');
    error.status = 400;
    throw error;
  }
  return products.map((product) => {
    if (!product || typeof product !== 'object' || Array.isArray(product)) {
      const error = new Error('Invalid product');
      error.status = 400;
      throw error;
    }
    if (typeof product.id !== 'string' || !product.id.trim() || typeof product.title !== 'string') {
      const error = new Error('Invalid product');
      error.status = 400;
      throw error;
    }
    const gallery = Array.isArray(product.gallery)
      ? product.gallery.map(cleanPhoto).filter(Boolean)
      : undefined;
    return {
      ...product,
      id: product.id.trim(),
      imageUrl: cleanPhoto(product.imageUrl) || gallery?.[0],
      gallery: gallery && gallery.length > 0 ? gallery : undefined,
    };
  });
};

const readLocal = () => {
  if (!fs.existsSync(LOCAL_FILE)) return null;
  return JSON.parse(fs.readFileSync(LOCAL_FILE, 'utf8'));
};

const readBlob = async () => {
  const { get } = await import('@vercel/blob');
  try {
    const result = await get(BLOB_PATH, { access: 'public', useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    return JSON.parse(await new Response(result.stream).text());
  } catch (error) {
    const message = String(error?.message || error);
    if (/not found|404/i.test(message)) return null;
    throw error;
  }
};

const readShared = async () => {
  if (blobConfigured()) return readBlob();
  if (process.env.VERCEL) return null;
  return readLocal();
};

const writeLocal = (body, overwrite) => {
  fs.mkdirSync(path.dirname(LOCAL_FILE), { recursive: true });
  if (!overwrite) {
    try {
      fs.writeFileSync(LOCAL_FILE, body, { flag: 'wx' });
      return;
    } catch (error) {
      if (error && error.code === 'EEXIST') {
        const conflict = new Error('Catalog already exists');
        conflict.status = 409;
        conflict.snapshot = readLocal();
        throw conflict;
      }
      throw error;
    }
  }
  fs.writeFileSync(LOCAL_FILE, body);
};

const writeBlob = async (body, overwrite) => {
  const { put } = await import('@vercel/blob');
  try {
    await put(BLOB_PATH, body, {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: overwrite,
      contentType: 'application/json',
    });
  } catch (error) {
    const message = String(error?.message || error);
    if (!overwrite && /already exists/i.test(message)) {
      const conflict = new Error('Catalog already exists');
      conflict.status = 409;
      conflict.snapshot = await readBlob();
      throw conflict;
    }
    throw error;
  }
};

const writeShared = async (payload, overwrite) => {
  const body = JSON.stringify(payload);
  if (Buffer.byteLength(body) > MAX_BYTES) {
    const error = new Error('Catalog is too large');
    error.status = 413;
    throw error;
  }
  if (blobConfigured()) {
    await writeBlob(body, overwrite);
    return;
  }
  if (process.env.VERCEL) {
    const error = new Error('Shared catalog storage is not configured');
    error.status = 503;
    throw error;
  }
  writeLocal(body, overwrite);
};

const pinMatches = (pin) => {
  const value = Array.isArray(pin) ? pin[0] : pin;
  return value === ADMIN_PIN;
};

export async function handleCatalog(method, pin, rawBody) {
  try {
    if (method === 'GET') {
      const snapshot = await readShared();
      if (!snapshot || !Array.isArray(snapshot.products)) {
        return { status: 404, body: { products: null } };
      }
      return { status: 200, body: snapshot };
    }

    if (method !== 'PUT') {
      return { status: 405, body: { error: 'Method not allowed' } };
    }
    if (!pinMatches(pin)) {
      return { status: 401, body: { error: 'Unauthorized' } };
    }
    if (rawBody && Buffer.byteLength(rawBody) > MAX_BYTES) {
      return { status: 413, body: { error: 'Catalog is too large' } };
    }

    const parsed = rawBody ? JSON.parse(rawBody) : {};
    const products = cleanCatalog(parsed.products);
    const snapshot = { updatedAt: Date.now(), products };
    await writeShared(snapshot, !parsed.seed);
    return { status: 200, body: snapshot };
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { status: 400, body: { error: 'Invalid catalog' } };
    }
    const status = error?.status || 500;
    if (status === 409 && error.snapshot) {
      return { status: 409, body: error.snapshot };
    }
    if (status === 400 || status === 401 || status === 413 || status === 503) {
      return { status, body: { error: error.message } };
    }
    console.error(error);
    return { status: 500, body: { error: 'Catalog sync failed' } };
  }
}

const readRequestBody = async (req) => {
  if (req.body != null && req.body !== '') {
    return typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString('utf8');
};

export default async function handler(req, res) {
  const pin = req.headers['x-admin-pin'];
  const rawBody = req.method === 'PUT' ? await readRequestBody(req) : '';
  const result = await handleCatalog(req.method, pin, rawBody);
  res.statusCode = result.status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(result.body));
}
