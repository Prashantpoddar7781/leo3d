import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ProductItem } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOrderProduct: (productTitle: string, colorId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOrderProduct,
}) => {
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    if (product) {
      setGalleryIndex(0);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const photos =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.imageUrl
        ? [product.imageUrl]
        : [];
  const activePhoto = photos[galleryIndex] || product.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
        className="bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Mobile-Safe Header */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 truncate">
              {product.categoryLabel} · {product.ageRange}
            </p>
            <h3
              id="product-detail-title"
              className="text-lg sm:text-xl font-extrabold text-slate-900 truncate"
            >
              {product.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="min-w-[40px] min-h-[40px] shrink-0 flex items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px] bg-slate-50 border-b md:border-b-0 md:border-r border-slate-100">
            <ProductVisual
              product={activePhoto ? { ...product, imageUrl: activePhoto } : product}
              selectedColorId={product.defaultColorId}
            />
            {photos.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-950/65 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
                {photos.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      galleryIndex === idx
                        ? 'bg-white text-slate-950'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Photo {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {product.shortDescription}
              </p>

              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 mb-4">
                <p className="text-xs font-bold text-amber-900 mb-1">Maker&apos;s Note</p>
                <p className="text-xs font-medium text-amber-950/80 leading-relaxed">
                  {product.story}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div>
                <span className="text-xs font-medium text-slate-500 block">
                  Suggested Gift Price
                </span>
                <span className="text-2xl font-extrabold text-slate-900 tabular-nums">
                  {product.priceLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOrderProduct(product.title, product.defaultColorId)}
                className="px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/20 text-sm font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all cursor-pointer whitespace-nowrap"
              >
                Order Custom Print
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
