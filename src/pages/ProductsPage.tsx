import React, { useState } from 'react';
import { FILAMENT_COLORS, PRODUCTS, ProductCategory, ProductItem } from '../data/catalog';
import { ProductVisual } from '../components/ProductVisual';
import { MarbleRunGame } from '../components/MarbleRunGame';

interface ProductsPageProps {
  onSelectProduct: (product: ProductItem) => void;
  onOpenCustomOrder: (projectTitle?: string, colorId?: string) => void;
}

const CATEGORIES: Array<{ id: ProductCategory; label: string; activeBg: string }> = [
  { id: 'all', label: 'All Creations', activeBg: 'bg-slate-900 text-white border-slate-900' },
  { id: 'games', label: 'Games & Puzzles', activeBg: 'bg-rose-600 text-white border-rose-600' },
  { id: 'planes', label: 'Planes & Flyers', activeBg: 'bg-indigo-600 text-white border-indigo-600' },
  { id: 'sculptures', label: 'Sculptures & Art', activeBg: 'bg-emerald-600 text-white border-emerald-600' },
];

const CARD_ACCENTS = [
  { strip: 'bg-gradient-to-r from-rose-500 to-amber-500', shadow: 'shadow-sm hover:shadow-xl hover:shadow-rose-950/10' },
  { strip: 'bg-gradient-to-r from-indigo-600 to-sky-500', shadow: 'shadow-sm hover:shadow-xl hover:shadow-indigo-950/10' },
  { strip: 'bg-gradient-to-r from-amber-500 to-orange-500', shadow: 'shadow-sm hover:shadow-xl hover:shadow-amber-950/10' },
  { strip: 'bg-gradient-to-r from-emerald-500 to-teal-500', shadow: 'shadow-sm hover:shadow-xl hover:shadow-emerald-950/10' },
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-20 space-y-10 sm:space-y-14">
      {/* Studio Page Header Banner */}
      <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-r from-indigo-50/80 via-white to-amber-50/70 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            3D Models &amp; Playable Toys · Custom Printed to Order
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight [text-wrap:balance]">
            Planes, Sculptures &amp; Interactive Games
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Browse Leo&apos;s favorite 3D-printed models below, swap filament colors on the planes
            and puzzles, or tap and play his live digital Marble Run game!
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenCustomOrder()}
          className="w-full md:w-auto px-5 py-3 min-h-[46px] rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white text-sm font-semibold shadow-md shadow-rose-600/20 hover:shadow-lg hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
        >
          Request Any Custom 3D Idea
        </button>
      </div>

      {/* Interactive Playable Marble Game Section (Right on Products Page!) */}
      <MarbleRunGame
        onRequestCustomGame={() =>
          onOpenCustomOrder('Custom Motorized Marble Run Game', 'toy-red')
        }
      />

      {/* Product Catalog Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            All 3D Printed Models ({visibleProducts.length})
          </h2>

          {/* Mobile-Friendly Interactive Filter Segmented Control */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  filter === cat.id
                    ? `${cat.activeBg} shadow-sm`
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product, index) => {
            const activeColorId = cardColors[product.id] || product.defaultColorId;
            const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

            return (
              <article
                key={product.id}
                className={`group rounded-2xl border border-slate-200/90 ${accent.shadow} bg-white overflow-hidden flex flex-col hover:-translate-y-0.5 transition-all duration-300`}
              >
                <div className={`h-1 w-full ${accent.strip}`} />
                <div
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/3] overflow-hidden cursor-pointer border-b border-slate-100"
                >
                  <ProductVisual product={product} selectedColorId={activeColorId} />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">
                      {product.categoryLabel} · {product.printTime} · {product.ageRange}
                    </p>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors cursor-pointer"
                    >
                      {product.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Quick Color Swatch Tester for SVG Models */}
                  {!product.imageUrl && (
                    <div className="flex items-center gap-2.5 py-1">
                      <span className="text-xs font-semibold text-slate-500 mr-1">Try color:</span>
                      {FILAMENT_COLORS.slice(0, 4).map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() =>
                            setCardColors((prev) => ({ ...prev, [product.id]: c.id }))
                          }
                          aria-label={`Preview ${product.title} in ${c.name}`}
                          className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                            activeColorId === c.id
                              ? 'border-slate-900 ring-2 ring-slate-900/20 scale-110 shadow-sm'
                              : 'border-white ring-1 ring-slate-200 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <span className="text-xl font-extrabold text-slate-900 tabular-nums">
                      {product.priceLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="px-3.5 py-2 min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenCustomOrder(product.title, activeColorId)}
                        className="px-3.5 py-2 min-h-[40px] rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-sm hover:bg-indigo-700 transition-colors cursor-pointer whitespace-nowrap"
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
      </section>
    </div>
  );
};
