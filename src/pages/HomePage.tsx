import React from 'react';
import { ArrowRight, Gamepad2, Film, Star, Plane, Sparkles, Palette, Layers } from 'lucide-react';
import { INITIAL_REVIEWS, PageId, ProductItem } from '../data/catalog';
import { ProductVisual } from '../components/ProductVisual';
import { productDemoVideo } from '../data/productDemos';

interface HomePageProps {
  products: ProductItem[];
  onNavigate: (page: PageId) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenCustomOrder: (projectTitle?: string) => void;
  onPlayGame: () => void;
}

const LAB_HIGHLIGHTS = [
  {
    title: 'Marble Coasters',
    subtitle: 'Motorized & Interactive',
    icon: Gamepad2,
    cardClass: 'from-indigo-500/12 via-blue-500/8 to-sky-500/12 border-indigo-200/90',
    iconClass: 'bg-indigo-600 text-white shadow-indigo-600/25',
  },
  {
    title: 'Glider Planes',
    subtitle: 'Snap-Fit Aerodynamics',
    icon: Plane,
    cardClass: 'from-rose-500/12 via-pink-500/8 to-orange-500/12 border-rose-200/90',
    iconClass: 'bg-rose-500 text-white shadow-rose-500/25',
  },
  {
    title: 'Voronoi Art',
    subtitle: 'Sculpted Desk Figures',
    icon: Sparkles,
    cardClass: 'from-emerald-500/12 via-teal-500/8 to-cyan-500/12 border-emerald-200/90',
    iconClass: 'bg-emerald-600 text-white shadow-emerald-600/25',
  },
  {
    title: 'Custom Colors',
    subtitle: '100% Plant-Safe PLA',
    icon: Palette,
    cardClass: 'from-amber-500/15 via-yellow-500/10 to-orange-500/12 border-amber-200/90',
    iconClass: 'bg-amber-500 text-white shadow-amber-500/25',
  },
];

const CARD_THEMES = [
  {
    border: 'border-rose-200/90',
    cardBg: 'bg-gradient-to-b from-white via-white to-rose-50/60',
    shadow: 'shadow-sm hover:shadow-xl hover:shadow-rose-500/12',
    strip: 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500',
    badge: 'bg-rose-50 text-rose-700 border-rose-200/80',
    priceBg: 'bg-rose-100/80 text-rose-800',
    ctaText: 'text-rose-600',
  },
  {
    border: 'border-indigo-200/90',
    cardBg: 'bg-gradient-to-b from-white via-white to-indigo-50/60',
    shadow: 'shadow-sm hover:shadow-xl hover:shadow-indigo-500/12',
    strip: 'bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-400',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    priceBg: 'bg-indigo-100/80 text-indigo-800',
    ctaText: 'text-indigo-600',
  },
  {
    border: 'border-emerald-200/90',
    cardBg: 'bg-gradient-to-b from-white via-white to-emerald-50/60',
    shadow: 'shadow-sm hover:shadow-xl hover:shadow-emerald-500/12',
    strip: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-400',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    priceBg: 'bg-emerald-100/80 text-emerald-800',
    ctaText: 'text-emerald-700',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  products,
  onNavigate,
  onSelectProduct,
  onOpenCustomOrder,
  onPlayGame,
}) => {
  const featuredList = products.filter((p) => p.featured);
  const featuredProducts = (featuredList.length > 0 ? featuredList : products).slice(0, 3);
  const featuredReview = INITIAL_REVIEWS[0];

  return (
    <div className="space-y-12 sm:space-y-18 pb-16 sm:pb-20">
      {/* Vibrant Studio Hero — Compact & Mobile-Friendly */}
      <section className="relative bg-gradient-to-br from-indigo-50/90 via-rose-50/60 to-amber-50/80 border-b border-slate-200/80 overflow-hidden">
        {/* Soft decorative ambient color blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-indigo-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-80 h-80 rounded-full bg-rose-400/15 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Column: Typographic Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="space-y-3.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-indigo-200/80 text-xs font-semibold text-indigo-700 shadow-xs w-fit">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-600 to-rose-500" />
                  14-Year-Old 3D Designer · CAD &amp; Toy Maker
                </span>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-slate-900 tracking-tight leading-[1.06] [text-wrap:balance]">
                  Wild 3D Planes, Sculptures &amp;{' '}
                  <span className="bg-gradient-to-r from-indigo-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                    Playable Games.
                  </span>
                </h1>
                <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Every plane, gear puzzle, and marble coaster is designed in 3D CAD by Reyansh and
                  printed layer by layer in bright, kid-safe PLA. Pick your colors or test-drive
                  his marble game right here.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 text-white text-sm font-semibold shadow-md shadow-indigo-600/25 hover:shadow-lg hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  <Gamepad2 className="w-4 h-4" />
                  Explore Models &amp; Play Game
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCustomOrder()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl border border-rose-200 bg-white/90 text-rose-700 text-sm font-semibold shadow-sm hover:bg-rose-50 hover:border-rose-300 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  Order a Custom Print
                </button>
              </div>
            </div>

            {/* Right Column: Compact Colorful Lab Bento (No duplicate oversized photos) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/80 bg-white/75 backdrop-blur-md p-4 sm:p-5 shadow-xl shadow-indigo-950/8 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <Layers className="w-3.5 h-3.5 text-indigo-600" />
                    Inside Reyansh&apos;s Print Lab
                  </span>
                  <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                    4 Specialties
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {LAB_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => onNavigate('products')}
                        className={`text-left rounded-2xl border bg-gradient-to-br ${item.cardClass} p-3.5 sm:p-4 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer`}
                      >
                        <div
                          className={`w-8 h-8 rounded-xl ${item.iconClass} shadow-sm flex items-center justify-center mb-2.5`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <p className="text-xs sm:text-sm font-extrabold text-slate-900 leading-tight">
                          {item.title}
                        </p>
                        <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                          {item.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Vibrant Studio Stats Strip Below Hero */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 to-sky-50/80 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Catalog</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">42+</p>
              <p className="text-xs font-medium text-slate-600 mt-0.5">
                Original 3D Models Designed
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/90 to-orange-50/80 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Experience</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                1,140 hrs
              </p>
              <p className="text-xs font-medium text-slate-600 mt-0.5">
                Total 3D Printing Logged
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50/90 to-pink-50/80 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">Maker</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                Age 14
              </p>
              <p className="text-xs font-medium text-slate-600 mt-0.5">
                Designing &amp; Slicing Since Age 11
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 to-teal-50/80 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Material</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                100% PLA
              </p>
              <p className="text-xs font-medium text-slate-600 mt-0.5">
                Plant-Based Kid-Safe Filament
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vibrant Midnight Gradient Marquee Ribbon */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-rose-950 py-3.5 overflow-hidden border-y border-indigo-900/60">
        <div className="flex whitespace-nowrap animate-marquee text-xs sm:text-sm font-semibold text-amber-300 gap-8">
          <span>Motorized Marble Runs</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Snap-Fit Glider Planes</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Voronoi Desk Sculptures</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Custom Color Combos</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Print-in-Place Fidget Gears</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Motorized Marble Runs</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Snap-Fit Glider Planes</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Voronoi Desk Sculptures</span>
          <span aria-hidden="true" className="text-white">
            ·
          </span>
          <span>Custom Color Combos</span>
        </div>
      </div>

      {/* Featured Creations */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 mb-1">Maker Favorites</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Fresh Off the Print Bed
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-full bg-white border border-slate-300 shadow-sm text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer"
          >
            See all {products.length} models &amp; play the game
            <ArrowRight className="w-4 h-4 text-indigo-600" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {featuredProducts.map((product, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];
            return (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className={`group rounded-2xl border ${theme.border} ${theme.shadow} ${theme.cardBg} overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 transition-all duration-300`}
              >
                <div className={`h-1.5 w-full ${theme.strip}`} />
                <div
                  className={`${
                    productDemoVideo(product.id) ? 'h-64 sm:h-72' : 'h-40 sm:h-44'
                  } overflow-hidden border-b border-slate-100/80`}
                >
                  <ProductVisual product={product} />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-1.5 ${theme.badge}`}>
                      {product.categoryLabel} · {product.ageRange}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                      {product.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-slate-200/60">
                    <span className={`px-2.5 py-1 rounded-lg text-sm sm:text-base font-extrabold tabular-nums ${theme.priceBg}`}>
                      {product.priceLabel}
                    </span>
                    <span className={`text-xs font-bold ${theme.ctaText} group-hover:translate-x-0.5 transition-transform`}>
                      Customize &amp; View →
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Two-Action Highlight: Live Game + Behind the Scenes Videos */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 text-white p-6 sm:p-8 border border-indigo-700/50 shadow-xl shadow-indigo-950/20 flex flex-col justify-between gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-400/20 blur-2xl"
          />
          <div className="relative space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-semibold border border-amber-400/30">
                <Gamepad2 className="w-3.5 h-3.5" />
                Interactive Arcade
              </span>
              <span className="text-[11px] font-medium text-indigo-200/80">Browser Playable</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
              Tap &amp; Play Reyansh&apos;s Marble Run Right in Your Browser
            </h3>
            <p className="text-sm text-indigo-100/90 leading-relaxed">
              Drop marbles down the red S-curve, tap the blue bumper pegs for combos, and crank the
              yellow lift gear before ordering your own custom-colored real 3D print!
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold text-indigo-100">
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">45s Arcade + Free Play</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">Turbo Gear Boost</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">Live Sound FX</span>
            </div>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={onPlayGame}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 text-sm font-bold shadow-md hover:brightness-105 transition-all cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              Play Marble Game Now
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-cyan-950 text-white p-6 sm:p-8 border border-emerald-700/50 shadow-xl shadow-emerald-950/20 flex flex-col justify-between gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-emerald-400/20 blur-2xl"
          />
          <div className="relative space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
                <Film className="w-3.5 h-3.5" />
                Behind the Scenes
              </span>
              <span className="text-[11px] font-medium text-emerald-200/80">Interactive Reels</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
              Watch How Every Plane &amp; Toy Is Designed and Printed
            </h3>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Check out interactive timelapse reels of the 24-hour marble run print, SkyDart CAD
              wing tests, and layer-by-layer slicing.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold text-emerald-100">
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">3 Studio Reels</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">1x / 2x Speed</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10">Layer Counter</span>
            </div>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => onNavigate('behind-the-scenes')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-white text-slate-950 text-sm font-bold shadow-md hover:bg-emerald-50 transition-all cursor-pointer"
            >
              <Film className="w-4 h-4 text-emerald-700" />
              Watch Making-Of Videos
            </button>
          </div>
        </div>
      </section>

      {/* Adjacent Proof Quote */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-r from-amber-50/90 via-rose-50/45 to-indigo-50/60 shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-rose-500 to-indigo-600" />
          <div className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-amber-200/80 text-amber-500 shadow-xs">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
                <span className="text-xs font-bold text-slate-800 ml-1 tabular-nums">
                  5.0 / 5 Parent &amp; Kid Rated
                </span>
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                &ldquo;{featuredReview.quote}&rdquo;
              </p>
              <p className="text-xs font-semibold text-slate-600">
                {featuredReview.authorName} · {featuredReview.role} ·{' '}
                <span className="text-indigo-600">{featuredReview.productBought}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="w-full md:w-auto px-5 py-3 min-h-[44px] rounded-full border border-indigo-200 bg-white text-sm font-semibold text-indigo-700 shadow-sm hover:bg-indigo-50 hover:border-indigo-300 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Read All Reviews
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
