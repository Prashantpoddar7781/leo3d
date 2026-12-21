import { ProductItem } from './data/catalog';

export interface CatalogSnapshot {
  updatedAt: number;
  products: ProductItem[];
}

export interface SharedCatalogResult {
  ok: boolean;
  missing?: boolean;
  snapshot: CatalogSnapshot | null;
}

const isSnapshot = (value: unknown): value is CatalogSnapshot => {
  if (!value || typeof value !== 'object') return false;
  const snapshot = value as CatalogSnapshot;
  return typeof snapshot.updatedAt === 'number' && Array.isArray(snapshot.products);
};

export async function fetchSharedCatalog(): Promise<SharedCatalogResult> {
  try {
    const response = await fetch('/api/catalog', { cache: 'no-store' });
    if (response.status === 404) return { ok: false, missing: true, snapshot: null };
    if (!response.ok) return { ok: false, snapshot: null };
    const data: unknown = await response.json();
    if (!isSnapshot(data)) return { ok: false, snapshot: null };
    return { ok: true, snapshot: data };
  } catch {
    return { ok: false, snapshot: null };
  }
}

export async function publishSharedCatalog(
  products: ProductItem[],
  seed = false,
): Promise<SharedCatalogResult> {
  try {
    const response = await fetch('/api/catalog', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': '7781',
      },
      body: JSON.stringify({ products, seed }),
    });
    const data: unknown = await response.json().catch(() => null);
    const snapshot = isSnapshot(data) ? data : null;
    if (response.ok) return { ok: true, snapshot };
    if (response.status === 409) return { ok: false, snapshot };
    return { ok: false, snapshot: null };
  } catch {
    return { ok: false, snapshot: null };
  }
}
