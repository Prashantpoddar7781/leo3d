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
  { border: 'border-slate-900', shadow: 'shadow-[5px_5px_0px_#EF4444]', strip: 'bg-red-500' },
  { border: 'border-slate-900', shadow: 'shadow-[5px_5px_0px_#2563EB]', strip: 'bg-blue-600' },
  { border: 'border-slate-900', shadow: 'shadow-[5px_5px_0px_#F59E0B]', strip: 'bg-amber-400' },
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
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* Colorful Split-Screen Hero */}
      <section className="bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100 border-b-2 border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Typographic Hierarchy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5 sm:space-y-6">
              <div className="space-y-3 sm:space-y-4">
                <p className="text-sm font-bold text-blue-700">
                  14-Year-Old 3D Designer · CAD &amp; Toy Maker
                </p>
                <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-slate-900 tracking-tight leading-[1.06] [text-wrap:balance]">
                  Wild 3D Planes, Sculptures &amp; Playable Games.
                </h1>
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                  Every plane, gear puzzle, and marble coaster is designed in 3D CAD by Leo and
                  printed layer by layer in bright, kid-safe PLA. Pick your colors or test-drive
                  his marble game right here.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-blue-600 text-white text-sm font-bold border-2 border-slate-900 shadow-[4px_4px_0px_#0F172A] hover:bg-blue-700 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Gamepad2 className="w-4 h-4" />
                  Explore Models &amp; Play Game
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCustomOrder()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl border-2 border-slate-900 bg-white text-slate-900 text-sm font-bold shadow-[4px_4px_0px_#EF4444] hover:bg-rose-50 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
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
                    className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-bold border-2 border-slate-900 transition-all cursor-pointer whitespace-nowrap ${
                      heroIndex === idx
                        ? 'bg-red-500 text-white shadow-[3px_3px_0px_#0F172A]'
                        : 'bg-white text-slate-900 hover:bg-amber-100'
                    }`}
                  >
                    {idx === 0 ? '01. Marble Run Game' : '02. Voronoi Eagle'}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Real Uploaded Work Showcase */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[450px] rounded-2xl overflow-hidden border-2 border-slate-900 shadow-[6px_6px_0px_#2563EB] bg-slate-100">
                <img
                  src={activeHero.imageUrl}
                  alt={activeHero.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent text-white">
                  <p className="text-xs text-amber-300 font-bold mb-1">{activeHero.meta}</p>
                  <p className="text-lg sm:text-xl font-extrabold">{activeHero.title}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Color-Coded Maker Stats Strip Below Hero */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl border-2 border-slate-900 bg-sky-200 p-4 shadow-[3px_3px_0px_#0F172A]">
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">42+</p>
              <p className="text-xs font-semibold text-slate-800 mt-1">
                Original 3D Models Designed
              </p>
            </div>
            <div className="rounded-xl border-2 border-slate-900 bg-amber-300 p-4 shadow-[3px_3px_0px_#0F172A]">
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
                1,140 hrs
              </p>
              <p className="text-xs font-semibold text-slate-900 mt-1">
                Total 3D Printing Logged
              </p>
            </div>
            <div className="rounded-xl border-2 border-slate-900 bg-rose-200 p-4 shadow-[3px_3px_0px_#0F172A]">
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
                Age 14
              </p>
              <p className="text-xs font-semibold text-slate-800 mt-1">
                Designing &amp; Slicing Since Age 11
              </p>
            </div>
            <div className="rounded-xl border-2 border-slate-900 bg-emerald-200 p-4 shadow-[3px_3px_0px_#0F172A]">
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
                100% PLA
              </p>
              <p className="text-xs font-semibold text-slate-800 mt-1">
                Plant-Based Kid-Safe Filament
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bold Cobalt Marquee Ribbon */}
      <div className="border-y-2 border-slate-900 bg-blue-600 py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee text-xs sm:text-sm font-bold text-amber-300 gap-8">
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
            <p className="text-xs font-bold text-red-600 mb-1">Maker Favorites</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Fresh Off the Print Bed
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-amber-300 border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-xs sm:text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
          >
            See all 6 models &amp; play the game
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];
            return (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className={`group rounded-2xl border-2 ${theme.border} ${theme.shadow} bg-white overflow-hidden flex flex-col cursor-pointer hover:-translate-y-0.5 transition-transform`}
              >
                <div className={`h-2 w-full ${theme.strip}`} />
                <div className="aspect-[4/3] overflow-hidden border-b-2 border-slate-900">
                  <ProductVisual product={product} />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">
                      {product.categoryLabel} · {product.printTime} · {product.ageRange}
                    </p>
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                    <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                      {product.priceLabel}
                    </span>
                    <span className="text-xs font-bold text-blue-600">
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
        <div className="rounded-2xl bg-blue-600 text-white p-6 sm:p-7 border-2 border-slate-900 shadow-[6px_6px_0px_#F59E0B] flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-bold text-amber-300">Interactive Arcade</p>
            <h3 className="text-2xl font-extrabold leading-snug">
              Tap &amp; Play Leo&apos;s Marble Run Right in Your Browser
            </h3>
            <p className="text-sm text-blue-50 leading-relaxed">
              Drop marbles down the red S-curve, tap the blue bumper pegs for combos, and crank the
              yellow lift gear before ordering your own custom-colored real 3D print!
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-amber-400 text-slate-950 border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-sm font-extrabold hover:bg-amber-300 transition-colors cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" />
              Play Marble Game Now
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-emerald-500 text-slate-950 p-6 sm:p-7 border-2 border-slate-900 shadow-[6px_6px_0px_#0F172A] flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-900">Behind the Scenes</p>
            <h3 className="text-2xl font-extrabold leading-snug">
              Watch How Every Plane &amp; Toy Is Designed and Printed
            </h3>
            <p className="text-sm text-slate-900 leading-relaxed">
              Check out interactive timelapse reels of the 24-hour marble run print, SkyDart CAD
              wing tests, and layer-by-layer slicing.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('behind-the-scenes')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-white text-slate-950 border-2 border-slate-900 shadow-[3px_3px_0px_#0F172A] text-sm font-extrabold hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <Film className="w-4 h-4" />
              Watch Making-Of Videos
            </button>
          </div>
        </div>
      </section>

      {/* Adjacent Proof Quote */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border-2 border-slate-900 bg-amber-100 shadow-[5px_5px_0px_#0F172A] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-1.5 text-red-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="text-xs font-bold text-slate-900 ml-1.5 tabular-nums">
                5.0 / 5 Parent &amp; Kid Rated
              </span>
            </div>
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
              &ldquo;{featuredReview.quote}&rdquo;
            </p>
            <p className="text-xs font-semibold text-slate-700">
              {featuredReview.authorName} · {featuredReview.role} · {featuredReview.productBought}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="w-full md:w-auto px-5 py-3 min-h-[44px] rounded-xl border-2 border-slate-900 bg-white text-sm font-bold text-slate-900 shadow-[3px_3px_0px_#0F172A] hover:bg-sky-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Read All Reviews
          </button>
        </div>
      </section>
    </div>
  );
};
