import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  Save,
  Upload,
  Link as LinkIcon,
  Star,
  CheckCircle2,
  RotateCcw,
  Image as ImageIcon,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/catalog';

const photoCandidates = (product: ProductItem): string[] => {
  const fallback = PRODUCTS.find((item) => item.id === product.id);
  const seen = new Set<string>();
  const sources = [
    ...(product.gallery || []),
    product.imageUrl,
    ...(fallback?.gallery || []),
    fallback?.imageUrl,
  ];
  const photos: string[] = [];
  sources.forEach((src) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    photos.push(src);
  });
  return photos;
};

const AdminPhoto: React.FC<{
  product: ProductItem;
  src?: string;
  alt: string;
  className?: string;
}> = ({ product, src, alt, className }) => {
  const sources = src ? [src, ...photoCandidates(product).filter((item) => item !== src)] : photoCandidates(product);
  const [index, setIndex] = useState(0);
  const current = sources[index];
  if (!current) return <ImageIcon className="w-4 h-4 text-slate-400" />;
  return (
    <img
      src={current}
      alt={alt}
      width={44}
      height={44}
      loading="eager"
      decoding="async"
      className={className || 'w-full h-full object-cover'}
      onError={() => setIndex((currentIndex) => currentIndex + 1)}
    />
  );
};

interface AdminDashboardModalProps {
  isOpen: boolean;
  products: ProductItem[];
  onUpdateProducts: (nextProducts: ProductItem[]) => Promise<boolean | void> | boolean | void;
  onResetDefaults: () => Promise<boolean | void> | boolean | void;
  onClose: () => void;
}

const compressImageFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 800;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

const getProductPhotos = (p: ProductItem): string[] => {
  if (p.gallery && p.gallery.length > 0) return p.gallery;
  if (p.imageUrl) return [p.imageUrl];
  return [];
};

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  products,
  onUpdateProducts,
  onResetDefaults,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState<string>(products[0]?.id || '');
  const [draft, setDraft] = useState<ProductItem | null>(products[0] || null);
  const [photos, setPhotos] = useState<string[]>(products[0] ? getProductPhotos(products[0]) : []);
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'editor'>('list');
  const openedAtRef = useRef(0);
  const saveLockRef = useRef(false);
  const saveLockAtRef = useRef(0);

  useEffect(() => {
    if (!isOpen) return;
    openedAtRef.current = Date.now();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const current = products.find((p) => p.id === selectedId) || products[0] || null;
    if (current) {
      setSelectedId(current.id);
      setDraft({ ...current });
      setPhotos(getProductPhotos(current));
    } else {
      setDraft(null);
      setPhotos([]);
    }
    setConfirmReset(false);
    setStatusMessage('');
    setMobileView('list');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClose = () => {
    // Ignore the tap that just unlocked the dashboard, which iOS can deliver again on the new overlay.
    if (Date.now() - openedAtRef.current < 700) return;
    onClose();
  };

  const selectProduct = (item: ProductItem) => {
    setSelectedId(item.id);
    setDraft({ ...item });
    setPhotos(getProductPhotos(item));
    setStatusMessage('');
    setMobileView('editor');
  };

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3000);
  };

  const normalizePrice = (raw: string): string => {
    const trimmed = raw.trim();
    if (!trimmed) return '₹1,380';
    if (trimmed.includes('₹')) return trimmed;
    const amount = Number(trimmed.replace(/[^0-9.]/g, ''));
    if (!Number.isFinite(amount) || amount <= 0) return trimmed;
    const rupees = trimmed.includes('$') ? amount * 92 : amount;
    return `₹${Math.round(rupees).toLocaleString('en-IN')}`;
  };

  const sharedToast = (saved: boolean | void, success: string) => {
    showToast(
      saved === false
        ? 'Saved on this device. The other device could not be updated.'
        : success,
    );
  };

  const saveDraft = async () => {
    const now = Date.now();
    if (saveLockRef.current || now - saveLockAtRef.current < 500) return;
    saveLockRef.current = true;
    saveLockAtRef.current = now;
    try {
      if (!draft) return;

      const title = draft.title.trim();
      const shortDescription = draft.shortDescription.trim();
      if (!title || !shortDescription) {
        showToast('Add a product name and description before saving.');
        return;
      }

      const categoryLabel =
        draft.category === 'games' ? 'Games & Puzzles' : 'Fidgets & Toys';

      const updated: ProductItem = {
        ...draft,
        title,
        priceLabel: normalizePrice(draft.priceLabel),
        categoryLabel,
        ageRange: draft.ageRange.trim() || 'Ages 6+',
        material: draft.material.trim() || 'Kid-Safe PLA',
        shortDescription,
        story: draft.story.trim(),
        imageUrl: photos[0] || undefined,
        gallery: photos.length > 0 ? photos : undefined,
      };

      const exists = products.some((p) => p.id === updated.id);
      const nextList = exists
        ? products.map((p) => (p.id === updated.id ? updated : p))
        : [updated, ...products];

      const saved = await Promise.resolve(onUpdateProducts(nextList));
      setDraft(updated);
      sharedToast(saved, 'Saved! Phone and PC will both show this.');
    } finally {
      saveLockRef.current = false;
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveDraft();
  };

  const handleAddNew = async () => {
    const newId = `product-${Date.now()}`;
    const newItem: ProductItem = {
      id: newId,
      title: 'New 3D Printed Toy',
      category: 'fidgets',
      categoryLabel: 'Fidgets & Toys',
      priceLabel: '₹1,380',
      printTime: '',
      partsCount: '',
      material: 'Kid-Safe PLA',
      ageRange: 'Ages 6+',
      shortDescription: 'Describe how this 3D print works and feels.',
      story: 'Designed and 3D printed in plant-safe PLA by Reyansh.',
      imageUrl: '',
      gallery: [],
      defaultColorId: 'cobalt-blue',
      featured: false,
    };
    const nextList = [newItem, ...products];
    const saved = await Promise.resolve(onUpdateProducts(nextList));
    setSelectedId(newId);
    setDraft(newItem);
    setPhotos([]);
    setMobileView('editor');
    sharedToast(saved, 'New product created. It will show on both phone and PC.');
  };

  const handleDeleteProduct = async (id: string) => {
    const nextList = products.filter((p) => p.id !== id);
    const saved = await Promise.resolve(onUpdateProducts(nextList));
    const fallback = nextList[0] || null;
    setSelectedId(fallback?.id || '');
    setDraft(fallback ? { ...fallback } : null);
    setPhotos(fallback ? getProductPhotos(fallback) : []);
    sharedToast(saved, 'Product removed on both phone and PC.');
  };

  const handleUploadPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      const compressed = await Promise.all(
        Array.from(files).map((file) => compressImageFile(file))
      );
      setPhotos((prev) => [...prev, ...compressed]);
      showToast(`Added ${compressed.length} photo(s). Click Save Changes to publish.`);
    } catch {
      showToast('Could not load one of the selected images.');
    } finally {
      e.target.value = '';
    }
  };

  const handleAddPhotoUrl = () => {
    const trimmed = photoUrlInput.trim();
    if (!trimmed) return;
    setPhotos((prev) => [...prev, trimmed]);
    setPhotoUrlInput('');
    showToast('Photo URL added. Click Save Changes to publish.');
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleMakeCover = (index: number) => {
    if (index === 0) return;
    setPhotos((prev) => {
      const next = [...prev];
      const [picked] = next.splice(index, 1);
      next.unshift(picked);
      return next;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center sm:p-4">
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={handleBackdropClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Admin Dashboard"
        className="relative bg-[#FAF9F6] sm:rounded-3xl border border-slate-200 shadow-2xl w-full max-w-6xl h-dvh max-h-dvh sm:h-[90dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:pt-0 sm:pb-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Studio Admin Bar */}
        <div className="shrink-0 bg-gradient-to-r from-[#0B1120] via-indigo-950 to-slate-900 text-white px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-indigo-900/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
                Reyansh&apos;s 3D Lab · Admin Studio
              </h2>
              <p className="text-[11px] text-indigo-200/80">
                {products.length} products live · Saves show on both phone and PC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {confirmReset ? (
              <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-xl">
                <span className="text-xs text-amber-200">Reset all?</span>
                <button
                  type="button"
                  onClick={() => {
                    void (async () => {
                      const saved = await Promise.resolve(onResetDefaults());
                      setConfirmReset(false);
                      showToast(
                        saved === false
                          ? 'Saved on this device. The other device could not be updated.'
                          : 'Catalog reset on both phone and PC.',
                      );
                    })();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-xs font-semibold hover:bg-rose-600 cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg bg-white/15 text-white text-xs cursor-pointer"
                >
                  No
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset Defaults</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 text-xs font-bold cursor-pointer"
            >
              <X className="w-4 h-4" />
              Exit Admin
            </button>
          </div>
        </div>

        {/* Main Workspace Split — Mobile uses full-screen List/Editor switch, Desktop uses 2-column scrollable grid */}
        <div className="flex-1 min-h-0 h-full overflow-hidden grid grid-cols-1 lg:grid-cols-12 grid-rows-[minmax(0,1fr)]">
          {/* Left Product List */}
          <aside
            className={`lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white h-full min-h-0 max-h-full flex-col overflow-hidden ${
              mobileView === 'list' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            <div className="shrink-0 p-3.5 border-b border-slate-100 flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Catalog ({products.length})
              </span>
              <button
                type="button"
                onClick={handleAddNew}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-xs font-semibold shadow-sm hover:brightness-105 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Product
              </button>
            </div>

            <div className="admin-pane-scroll h-0 min-h-0 flex-1 overflow-y-auto overscroll-contain p-2.5 space-y-1.5">
              {products.map((item) => {
                const isSelected = item.id === draft?.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => selectProduct(item)}
                    className={`flex items-center justify-between gap-2.5 p-2.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50/90 border-indigo-300 shadow-xs'
                        : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-11 h-11 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
                        <AdminPhoto product={item} alt={item.title} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] font-medium text-slate-500 truncate">
                          {item.categoryLabel} · <span className="text-indigo-600 font-bold">{item.priceLabel}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteProduct(item.id);
                      }}
                      aria-label={`Delete ${item.title}`}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right Product Editor */}
          <div
            className={`lg:col-span-8 h-full min-h-0 max-h-full flex-col overflow-hidden ${
              mobileView === 'editor' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            <div className="admin-pane-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6">
            <button
              type="button"
              onClick={() => setMobileView('list')}
              className="lg:hidden mb-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 shadow-xs hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-indigo-600" />
              Back to All Products ({products.length})
            </button>
            {draft ? (
              <form onSubmit={handleSave} noValidate className="space-y-5">
                <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <h3 className="text-base font-extrabold text-slate-900">
                      Product Details
                    </h3>
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(draft.featured)}
                        onChange={(e) =>
                          setDraft({ ...draft, featured: e.target.checked })
                        }
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      Show on Home Page
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Product Name
                      </label>
                      <input
                        type="text"
                        required
                        value={draft.title}
                        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Price
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.priceLabel}
                          onChange={(e) => setDraft({ ...draft, priceLabel: e.target.value })}
                          placeholder="₹1,380"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Category
                        </label>
                        <select
                          value={draft.category}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              category: e.target.value as 'fidgets' | 'games',
                            })
                          }
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        >
                          <option value="fidgets">Fidgets &amp; Toys</option>
                          <option value="games">Games &amp; Puzzles</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Age Range
                      </label>
                      <input
                        type="text"
                        value={draft.ageRange}
                        onChange={(e) => setDraft({ ...draft, ageRange: e.target.value })}
                        placeholder="Ages 6+"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Material
                      </label>
                      <input
                        type="text"
                        value={draft.material}
                        onChange={(e) => setDraft({ ...draft, material: e.target.value })}
                        placeholder="Kid-Safe PLA"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={draft.shortDescription}
                      onChange={(e) =>
                        setDraft({ ...draft, shortDescription: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Maker&apos;s Note
                    </label>
                    <textarea
                      rows={2}
                      value={draft.story}
                      onChange={(e) => setDraft({ ...draft, story: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    />
                  </div>
                </div>

                {/* Photos Manager */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        Product Photos ({photos.length})
                      </h3>
                      <p className="text-xs text-slate-500">
                        Upload photos from your device or paste an image URL.
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold hover:bg-indigo-100 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      Upload Photo
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleUploadPhotos}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Paste photo URL (e.g. /assets/products/... or https://...)"
                        value={photoUrlInput}
                        onChange={(e) => setPhotoUrlInput(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddPhotoUrl}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 cursor-pointer whitespace-nowrap"
                    >
                      + Add URL
                    </button>
                  </div>

                  {photos.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {photos.map((src, idx) => (
                        <div
                          key={`${src.slice(0, 32)}-${idx}`}
                          className="group relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]"
                        >
                          <AdminPhoto
                            product={draft}
                            src={src}
                            alt={`Product ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          {idx === 0 && (
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-bold shadow-xs inline-flex items-center gap-1">
                              <Star className="w-3 h-3 fill-current" /> Cover
                            </span>
                          )}
                          <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-slate-950/80 to-transparent flex items-center justify-between gap-1">
                            {idx !== 0 ? (
                              <button
                                type="button"
                                onClick={() => handleMakeCover(idx)}
                                className="px-2 py-1 rounded-lg bg-white/90 text-slate-900 text-[10px] font-bold hover:bg-white cursor-pointer"
                              >
                                Set Cover
                              </button>
                            ) : (
                              <span />
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemovePhoto(idx)}
                              aria-label="Remove photo"
                              className="p-1.5 rounded-lg bg-rose-500 text-white hover:bg-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
                      No photos yet. Upload a photo or paste a URL above.
                    </div>
                  )}
                </div>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
                <p className="text-sm font-semibold text-slate-600">
                  No product selected. Create a new product to get started!
                </p>
                <button
                  type="button"
                  onClick={handleAddNew}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add New Product
                </button>
              </div>
            )}
            </div>

            {draft && (
              <div className="shrink-0 border-t border-slate-200 bg-[#FAF9F6] px-4 sm:px-6 py-3 space-y-2">
                {statusMessage && (
                  <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                    statusMessage.startsWith('Add a product') || statusMessage.startsWith('Saved on this device')
                      ? 'bg-rose-50 border-rose-200 text-rose-800'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}>
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${statusMessage.startsWith('Add a product') || statusMessage.startsWith('Saved on this device') ? 'text-rose-600' : 'text-emerald-600'}`} />
                    <span>{statusMessage}</span>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(draft.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 active:bg-rose-200 cursor-pointer touch-manipulation"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Product
                  </button>

                  <button
                    type="button"
                    onPointerUp={(event) => {
                      if (event.pointerType === 'mouse') return;
                      saveDraft();
                    }}
                    onClick={() => saveDraft()}
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-semibold shadow-md shadow-indigo-600/20 hover:brightness-105 active:scale-[0.98] active:brightness-95 cursor-pointer touch-manipulation"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
