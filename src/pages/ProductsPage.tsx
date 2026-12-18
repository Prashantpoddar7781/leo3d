import React, { useState } from 'react';
import { FILAMENT_COLORS, PRODUCTS, ProductCategory, ProductItem } from '../data/catalog';
import { ProductVisual } from '../components/ProductVisual';
import { MarbleRunGame } from '../components/MarbleRunGame';

interface ProductsPageProps {
  onSelectProduct: (product: ProductItem) => void;
  onOpenCustomOrder: (projectTitle?: string, colorId?: string) => void;
}

const CATEGORIES: Array<{ id: ProductCategory; label: string; activeBg: string }> = [
  { id: 'all', label: 'All Creations', activeBg: 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white border-transparent shadow-sm shadow-indigo-600/20' },
  { id: 'fidgets', label: 'Fidgets & Toys', activeBg: 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white border-transparent shadow-sm shadow-violet-600/20' },
  { id: 'games', label: 'Games & Puzzles', activeBg: 'bg-gradient-to-r from-rose-600 to-pink-500 text-white border-transparent shadow-sm shadow-rose-600/20' },
  { id: 'planes', label: 'Planes & Flyers', activeBg: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-sm shadow-amber-500/20' },
  { id: 'sculptures', label: 'Sculptures & Art', activeBg: 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white border-transparent shadow-sm shadow-emerald-600/20' },
];

const CARD_ACCENTS = [
  {
    border: 'border-rose-200/90',
    cardBg: 'bg-gradient-to-b from-white via-white to-rose-50/55',
    strip: 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500',
    shadow: 'shadow-sm hover:shadow-xl hover:shadow-rose-500/12',
    badge: 'bg-rose-50 text-rose-700 border-rose-200/80',
    priceBg: 'bg-rose-100/80 text-rose-800',
  },
  {
    border: 'border-indigo-200/90',
    cardBg: 'bg-gradient-to-b from-white via-white to-indigo-50/55',
    strip: 'bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-400',
    shadow: 'shadow-sm hover:shadow-xl hover:shadow-indigo-500/12',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    priceBg: 'bg-indigo-100/80 text-indigo-800',
  },
  {
    border: 'border-amber-200/90',
    cardBg: 'bg-gradient-to-b from-white via-white to-amber-50/55',
    strip: 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-400',
    shadow: 'shadow-sm hover:shadow-xl hover:shadow-amber-500/12',
    badge: 'bg-amber-50 text-amber-800 border-amber-200/80',
    priceBg: 'bg-amber-100/80 text-amber-900',
  },
  {
    border: 'border-emerald-200/90',
    cardBg: 'bg-gradient-to-b from-white via-white to-emerald-50/55',
    strip: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-400',
    shadow: 'shadow-sm hover:shadow-xl hover:shadow-emerald-500/12',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    priceBg: 'bg-emerald-100/80 text-emerald-800',
  },
];

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onSelectProduct,
  onOpenCustomOrder,
}) => {
  const [filter, setFilter] = useState<ProductCategory>('all');
  const [cardColors, setCardColors] = useState<Record<string, string>>({});

  const visibleProducts =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-10 pb-16 sm:pb-20 space-y-8 sm:space-y-14">
      {/* Vibrant Studio Page Header Banner */}
      <div className="rounded-3xl border border-indigo-200/70 bg-gradient-to-r from-indigo-50/90 via-rose-50/70 to-amber-50/85 p-5 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            3D Models &amp; Playable Toys · Custom Printed to Order
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight [text-wrap:balance]">
            Planes, Sculptures &amp; Interactive Games
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Browse Leo&apos;s favorite 3D-printed models below, swap filament colors on the planes
            and puzzles, or tap and play his live digital Marble Run game!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <a
            href="#catalog-grid"
            className="md:hidden inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-xl border border-indigo-200 bg-white/90 text-indigo-700 text-xs font-semibold shadow-xs"
          >
            Jump to 3D Models ↓
          </a>
          <button
            type="button"
            onClick={() => onOpenCustomOrder()}
            className="w-full md:w-auto px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white text-sm font-semibold shadow-md shadow-rose-600/20 hover:shadow-lg hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
          >
            Request Any Custom 3D Idea
          </button>
        </div>
      </div>

      {/* Interactive Playable Marble Game Section (Right on Products Page!) */}
      <MarbleRunGame
        onRequestCustomGame={() =>
          onOpenCustomOrder('Custom Motorized Marble Run Game', 'toy-red')
        }
      />

      {/* Product Catalog Grid */}
      <section id="catalog-grid" className="space-y-5 sm:space-y-6 scroll-mt-20">
        <div className="rounded-2xl border border-indigo-100 bg-white/85 backdrop-blur-sm p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-0.5">
              Custom Printed in Plant-Safe PLA
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              All 3D Printed Models ({visibleProducts.length})
            </h2>
          </div>

          {/* Mobile-Friendly Horizontal Scrollable Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 sm:flex-wrap sm:overflow-visible sm:pb-0 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === cat.id
                    ? cat.activeBg
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleProducts.map((product, index) => {
            const activeColorId = cardColors[product.id] || product.defaultColorId;
            const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

            return (
              <article
                key={product.id}
                className={`group rounded-2xl border ${accent.border} ${accent.shadow} ${accent.cardBg} overflow-hidden flex flex-col hover:-translate-y-0.5 transition-all duration-300`}
              >
                <div className={`h-1.5 w-full ${accent.strip}`} />
                <div
                  onClick={() => onSelectProduct(product)}
                  className="h-40 sm:h-44 overflow-hidden cursor-pointer border-b border-slate-100/80"
                >
                  <ProductVisual product={product} selectedColorId={activeColorId} />
                </div>

                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-1.5 ${accent.badge}`}>
                      {product.categoryLabel} · {product.printTime}
                    </span>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors cursor-pointer leading-snug"
                    >
                      {product.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Quick Color Swatch Tester for SVG Models */}
                  {!product.imageUrl && (
                    <div className="flex items-center gap-2 rounded-xl bg-white/80 border border-slate-200/70 px-2.5 py-1.5">
                      <span className="text-[11px] font-semibold text-slate-500 mr-0.5">Color:</span>
                      {FILAMENT_COLORS.slice(0, 4).map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() =>
                            setCardColors((prev) => ({ ...prev, [product.id]: c.id }))
                          }
                          aria-label={`Preview ${product.title} in ${c.name}`}
                          className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
                            activeColorId === c.id
                              ? 'border-slate-900 ring-2 ring-slate-900/20 scale-110 shadow-sm'
                              : 'border-white ring-1 ring-slate-200 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-200/60">
                    <span className={`px-2.5 py-1 rounded-lg text-sm sm:text-base font-extrabold tabular-nums ${accent.priceBg}`}>
                      {product.priceLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="px-3 py-1.5 min-h-[38px] rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenCustomOrder(product.title, activeColorId)}
                        className="px-3 py-1.5 min-h-[38px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-xs font-semibold shadow-sm hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                      >
                        Order Custom
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Custom Idea Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/60 shadow-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Custom CAD &amp; Multi-Color Prints
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Don&apos;t See Your Dream Color or Model?
            </h3>
            <p className="text-sm text-slate-300">
              Pick any two filament colors or send Leo a brand-new toy idea to slice and print for you.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenCustomOrder()}
            className="w-full sm:w-auto px-6 py-3.5 min-h-[46px] rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 text-sm font-bold shadow-md hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
          >
            Request a Custom Build
          </button>
        </div>
      </section>
    </div>
  );
};
