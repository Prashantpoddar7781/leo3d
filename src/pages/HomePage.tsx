import React, { useState } from 'react';
import { ArrowRight, Gamepad2, Film, Star } from 'lucide-react';
import { INITIAL_REVIEWS, PRODUCTS, PageId, ProductItem } from '../data/catalog';
import { ProductVisual } from '../components/ProductVisual';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenCustomOrder: (projectTitle?: string) => void;
}

const HERO_SHOWCASE = [
  {
    id: 'marble',
    title: 'Motorized Chain-Lift Marble Run',
    meta: 'Games & Puzzles · 24h Print · 18 Snap-Fit Parts',
    imageUrl: '/assets/aistudio/unnamed__16__00e7a54b.png',
    alt: 'Colorful red, blue, yellow and white 3D printed motorized marble run game with blue and green marbles',
  },
  {
    id: 'eagle',
    title: 'Voronoi Lattice Eagle Sculpture',
    meta: 'Sculptures & Desk Art · 14h Print · Silk Silver PLA',
    imageUrl: '/assets/aistudio/106357_cbaa4b04.jpg',
    alt: 'White 3D printed Voronoi lattice eagle sculpture perched on an organic branch',
  },
];

const CARD_THEMES = [
  { border: 'border-slate-200/90', shadow: 'shadow-sm hover:shadow-xl hover:shadow-rose-950/10', strip: 'bg-gradient-to-r from-rose-500 to-amber-500' },
  { border: 'border-slate-200/90', shadow: 'shadow-sm hover:shadow-xl hover:shadow-indigo-950/10', strip: 'bg-gradient-to-r from-indigo-600 to-sky-500' },
  { border: 'border-slate-200/90', shadow: 'shadow-sm hover:shadow-xl hover:shadow-emerald-950/10', strip: 'bg-gradient-to-r from-amber-500 to-emerald-500' },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenCustomOrder,
}) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const activeHero = HERO_SHOWCASE[heroIndex];
  const featuredProducts = PRODUCTS.slice(0, 3);
  const featuredReview = INITIAL_REVIEWS[0];

  return (
    <div className="space-y-14 sm:space-y-20 pb-20">
      {/* Studio Split-Screen Hero */}
      <section className="relative bg-gradient-to-br from-slate-50 via-indigo-50/60 to-amber-50/50 border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Typographic Hierarchy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs font-semibold text-indigo-700 w-fit">
                  <span className="w-2 h-2 rounded-full bg-indigo-600" />
                  14-Year-Old 3D Designer · CAD &amp; Toy Maker
                </span>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 tracking-tight leading-[1.05] [text-wrap:balance]">
                  Wild 3D Planes, Sculptures &amp; Playable Games.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Every plane, gear puzzle, and marble coaster is designed in 3D CAD by Leo and
                  printed layer by layer in bright, kid-safe PLA. Pick your colors or test-drive
                  his marble game right here.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-sm font-semibold shadow-md shadow-indigo-600/20 hover:shadow-lg hover:from-indigo-700 hover:to-blue-700 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  <Gamepad2 className="w-4 h-4" />
                  Explore Models &amp; Play Game
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCustomOrder()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl border border-slate-300 bg-white/90 text-slate-800 text-sm font-semibold shadow-sm hover:bg-white hover:border-slate-400 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  Order a Custom Print
                </button>
              </div>

              {/* Real Photo Switcher Controls */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                {HERO_SHOWCASE.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    className={`px-4 py-2 min-h-[42px] rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                      heroIndex === idx
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white/80 text-slate-700 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    {idx === 0 ? '01. Marble Run Game' : '02. Voronoi Eagle'}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Real Uploaded Work Showcase */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[450px] rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl shadow-slate-900/15 bg-slate-100">
                <img
                  src={activeHero.imageUrl}
                  alt={activeHero.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent text-white">
                  <p className="text-xs text-amber-300 font-semibold mb-1 tracking-wide">{activeHero.meta}</p>
                  <p className="text-lg sm:text-xl font-extrabold">{activeHero.title}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Studio Stats Strip Below Hero */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-sm p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Catalog</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">42+</p>
              <p className="text-xs font-medium text-slate-600 mt-1">
                Original 3D Models Designed
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-sm p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Experience</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                1,140 hrs
              </p>
              <p className="text-xs font-medium text-slate-600 mt-1">
                Total 3D Printing Logged
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-sm p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Maker</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                Age 14
              </p>
              <p className="text-xs font-medium text-slate-600 mt-1">
                Designing &amp; Slicing Since Age 11
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-sm p-4 sm:p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Material</span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                100% PLA
              </p>
              <p className="text-xs font-medium text-slate-600 mt-1">
                Plant-Based Kid-Safe Filament
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sleek Midnight Marquee Ribbon */}
      <div className="bg-[#0B1120] py-3.5 overflow-hidden border-y border-slate-800">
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
            See all 6 models &amp; play the game
            <ArrowRight className="w-4 h-4 text-indigo-600" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];
            return (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className={`group rounded-2xl border ${theme.border} ${theme.shadow} bg-white overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 transition-all duration-300`}
              >
                <div className={`h-1 w-full ${theme.strip}`} />
                <div className="aspect-[4/3] overflow-hidden border-b border-slate-100">
                  <ProductVisual product={product} />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">
                      {product.categoryLabel} · {product.printTime} · {product.ageRange}
                    </p>
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                      {product.priceLabel}
                    </span>
                    <span className="text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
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
        <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-900 text-white p-6 sm:p-8 border border-indigo-800/60 shadow-xl shadow-indigo-950/15 flex flex-col justify-between gap-6">
          <div className="space-y-2.5">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-xs font-semibold border border-amber-400/30">
              Interactive Arcade
            </span>
            <h3 className="text-2xl font-extrabold leading-snug">
              Tap &amp; Play Leo&apos;s Marble Run Right in Your Browser
            </h3>
            <p className="text-sm text-indigo-100/90 leading-relaxed">
              Drop marbles down the red S-curve, tap the blue bumper pegs for combos, and crank the
              yellow lift gear before ordering your own custom-colored real 3D print!
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-amber-400 text-slate-950 text-sm font-bold shadow-md hover:bg-amber-300 transition-all cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              Play Marble Game Now
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white p-6 sm:p-8 border border-emerald-800/50 shadow-xl shadow-emerald-950/15 flex flex-col justify-between gap-6">
          <div className="space-y-2.5">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
              Behind the Scenes
            </span>
            <h3 className="text-2xl font-extrabold leading-snug">
              Watch How Every Plane &amp; Toy Is Designed and Printed
            </h3>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Check out interactive timelapse reels of the 24-hour marble run print, SkyDart CAD
              wing tests, and layer-by-layer slicing.
            </p>
          </div>
          <div>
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
        <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-r from-amber-50/90 via-white to-rose-50/70 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-1.5 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="text-xs font-semibold text-slate-700 ml-1.5 tabular-nums">
                5.0 / 5 Parent &amp; Kid Rated
              </span>
            </div>
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
              &ldquo;{featuredReview.quote}&rdquo;
            </p>
            <p className="text-xs font-medium text-slate-600">
              {featuredReview.authorName} · {featuredReview.role} · {featuredReview.productBought}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="w-full md:w-auto px-5 py-3 min-h-[44px] rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50 hover:border-slate-400 transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            Read All Reviews
          </button>
        </div>
      </section>
    </div>
  );
};
