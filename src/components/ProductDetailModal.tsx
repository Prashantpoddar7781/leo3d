import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';
import { FILAMENT_COLORS, ProductItem } from '../data/catalog';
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
  const [selectedColorId, setSelectedColorId] = useState<string>(
    product?.defaultColorId || 'toy-red'
  );

  useEffect(() => {
    if (product) {
      setSelectedColorId(product.defaultColorId);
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

  const activeColor =
    FILAMENT_COLORS.find((c) => c.id === selectedColorId) || FILAMENT_COLORS[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
        className="bg-white rounded-t-2xl sm:rounded-2xl border-2 border-slate-900 shadow-[6px_6px_0px_#F59E0B] max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Mobile-Safe Header */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 py-3.5 border-b-2 border-slate-900 bg-amber-50">
          <div className="min-w-0">
            <p className="text-xs font-bold text-blue-600 truncate">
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
            className="min-w-[44px] min-h-[44px] shrink-0 flex items-center justify-center rounded-xl border-2 border-slate-900 bg-rose-100 text-slate-900 hover:bg-rose-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[360px] bg-sky-50 border-b-2 md:border-b-0 md:border-r-2 border-slate-900">
            <ProductVisual product={product} selectedColorId={selectedColorId} />
          </div>

          <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                {product.shortDescription}
              </p>

              <div className="p-3.5 rounded-xl bg-amber-100 border-2 border-slate-900 mb-4">
                <p className="text-xs font-extrabold text-slate-900 mb-1">Maker&apos;s Note</p>
                <p className="text-xs font-medium text-slate-800 leading-relaxed">
                  {product.story}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-700 mb-4 tabular-nums">
                <div className="p-2.5 rounded-xl border-2 border-slate-900 bg-sky-100">
                  <span className="block text-slate-600 font-semibold">Print Time</span>
                  <span className="font-extrabold text-slate-900">{product.printTime}</span>
                </div>
                <div className="p-2.5 rounded-xl border-2 border-slate-900 bg-emerald-100">
                  <span className="block text-slate-600 font-semibold">Build</span>
                  <span className="font-extrabold text-slate-900">{product.partsCount}</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900 mb-2">
                  Preview Filament Color:{' '}
                  <span className="text-blue-600">{activeColor.name}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {FILAMENT_COLORS.map((color) => {
                    const active = color.id === selectedColorId;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColorId(color.id)}
                        aria-label={`Select ${color.name}`}
                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-transform cursor-pointer ${
                          active
                            ? 'border-slate-900 scale-105 shadow-sm'
                            : 'border-slate-300 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {active && <Check className="w-4 h-4 text-white drop-shadow" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t-2 border-slate-200">
              <div>
                <span className="text-xs font-semibold text-slate-500 block">
                  Suggested Gift Price
                </span>
                <span className="text-2xl font-extrabold text-slate-900 tabular-nums">
                  {product.priceLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOrderProduct(product.title, selectedColorId)}
                className="px-5 py-3 min-h-[46px] rounded-xl bg-blue-600 text-white border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-sm font-bold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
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
