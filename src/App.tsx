/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PRODUCTS, PageId, ProductItem } from './data/catalog';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { BehindTheScenesPage } from './pages/BehindTheScenesPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { MarbleRunGame } from './components/MarbleRunGame';
import { CustomOrderModal } from './components/CustomOrderModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { CatalogSnapshot, fetchSharedCatalog, publishSharedCatalog } from './catalogSync';

const STORAGE_KEY = 'leo3d_products_v2';
const FEATURED_SYNC_KEY = 'leo3d_home_featured_v1';
const INR_SYNC_KEY = 'leo3d_prices_inr_v1';
const NAME_SYNC_KEY = 'leo3d_name_reyansh_v1';
const MARBLE_PRICE_SYNC_KEY = 'leo3d_marble_price_500_v1';
const USD_TO_INR = 92;

const HOME_FEATURED_IDS = new Set([
  'articulated-pokeball-fidget',
  'custom-name-clicker-keychain',
  'gear-shifter-fidget',
]);

const DEFAULT_INR_PRICES: Record<string, string> = {
  'marble-run-deluxe': '₹500',
  'oreo-ratchet-spinner': '₹1,100',
  'articulated-pokeball-fidget': '₹1,380',
  'articulated-octopus': '₹1,290',
  'sensory-infinity-cube': '₹1,290',
  'custom-name-clicker-keychain': '₹1,100',
  'articulated-shark': '₹1,380',
  'gear-shifter-fidget': '₹1,200',
  'spiral-twist-fidget': '₹1,010',
  'twisty-star-fidget': '₹1,200',
  'expandable-wand': '₹1,470',
  'classic-infinity-cube': '₹1,010',
};

const formatInr = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString('en-IN')}`;

const ORIGINAL_USD: Record<string, number> = {
  'marble-run-deluxe': 38,
  'oreo-ratchet-spinner': 12,
  'articulated-pokeball-fidget': 15,
  'articulated-octopus': 14,
  'sensory-infinity-cube': 14,
  'custom-name-clicker-keychain': 12,
  'articulated-shark': 15,
  'gear-shifter-fidget': 13,
  'spiral-twist-fidget': 11,
  'twisty-star-fidget': 13,
  'expandable-wand': 16,
  'classic-infinity-cube': 11,
};

const toInrPrice = (product: ProductItem): string => {
  if (product.priceLabel.includes('₹')) return product.priceLabel;
  const amount = Number(product.priceLabel.replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(amount) || amount <= 0) return product.priceLabel;
  if (
    product.priceLabel.includes('$') &&
    DEFAULT_INR_PRICES[product.id] &&
    ORIGINAL_USD[product.id] === amount
  ) {
    return DEFAULT_INR_PRICES[product.id];
  }
  const rupees = product.priceLabel.includes('$') || amount < 100 ? amount * USD_TO_INR : amount;
  return formatInr(rupees);
};

const withHomeFeatured = (list: ProductItem[]): ProductItem[] =>
  list.map((product) => ({
    ...product,
    featured: HOME_FEATURED_IDS.has(product.id),
  }));

const withInrPrices = (list: ProductItem[]): ProductItem[] =>
  list.map((product) => ({
    ...product,
    priceLabel: toInrPrice(product),
  }));

const withReyanshName = (list: ProductItem[]): ProductItem[] =>
  list.map((product) => ({
    ...product,
    title: product.title.replace(/Leo/g, 'Reyansh'),
    shortDescription: product.shortDescription.replace(/Leo/g, 'Reyansh'),
    story: product.story.replace(/Leo/g, 'Reyansh'),
  }));

const usablePhoto = (src?: string): src is string =>
  Boolean(src && src.trim() && !src.startsWith('blob:'));

const withCatalogPhotos = (list: ProductItem[]): ProductItem[] =>
  list.map((product) => {
    const fallback = PRODUCTS.find((item) => item.id === product.id);
    if (!fallback?.imageUrl) return product;
    const gallery = (product.gallery || []).filter(usablePhoto);
    const imageUrl = usablePhoto(product.imageUrl) ? product.imageUrl : fallback.imageUrl;
    return {
      ...product,
      imageUrl,
      gallery: gallery.length > 0 ? gallery : fallback.gallery,
    };
  });

const withMarblePrice = (list: ProductItem[]): ProductItem[] =>
  list.map((product) => {
    if (product.id !== 'marble-run-deluxe') return product;
    const digits = product.priceLabel.replace(/[^\d]/g, '');
    if (digits === '3500' || digits === '3588' || digits === '38') {
      return { ...product, priceLabel: '₹500' };
    }
    return product;
  });

const loadSavedProducts = (): ProductItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let list: ProductItem[] = PRODUCTS;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        list = parsed;
      }
    }
    // Apply the current home lineup once, including catalogs already saved in this browser.
    if (!localStorage.getItem(FEATURED_SYNC_KEY)) {
      list = withHomeFeatured(list);
      localStorage.setItem(FEATURED_SYNC_KEY, '1');
    }
    if (!localStorage.getItem(INR_SYNC_KEY)) {
      list = withInrPrices(list);
      localStorage.setItem(INR_SYNC_KEY, '1');
    }
    if (!localStorage.getItem(NAME_SYNC_KEY)) {
      list = withReyanshName(list);
      localStorage.setItem(NAME_SYNC_KEY, '1');
    }
    if (!localStorage.getItem(MARBLE_PRICE_SYNC_KEY)) {
      list = withMarblePrice(list);
      localStorage.setItem(MARBLE_PRICE_SYNC_KEY, '1');
    }
    list = withCatalogPhotos(list);
    return list;
  } catch {
    // Fall back to default catalog
  }
  return PRODUCTS;
};

const NAV_ITEMS: Array<{ id: PageId; label: string; activeColor: string }> = [
  { id: 'home', label: 'Home', activeColor: 'text-indigo-600 bg-indigo-50/90' },
  { id: 'products', label: 'Products', activeColor: 'text-rose-600 bg-rose-50/90' },
  { id: 'behind-the-scenes', label: 'Making Of', activeColor: 'text-emerald-700 bg-emerald-50/90' },
  { id: 'about', label: 'About Reyansh', activeColor: 'text-amber-700 bg-amber-50/90' },
  { id: 'reviews', label: 'Reviews', activeColor: 'text-sky-700 bg-sky-50/90' },
];

export default function App() {
  const [products, setProducts] = useState<ProductItem[]>(loadSavedProducts);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [gameOpen, setGameOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderInitialProject, setOrderInitialProject] = useState<string | undefined>(undefined);
  const [orderInitialColor, setOrderInitialColor] = useState<string | undefined>(undefined);
  const [adminAuthOpen, setAdminAuthOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  const brandTapTimesRef = useRef<number[]>([]);
  const brandTouchCountedRef = useRef(false);
  const updatedAtRef = useRef(0);
  const publishingRef = useRef(false);
  const adminOpenRef = useRef(false);

  const adoptSnapshot = (snapshot: CatalogSnapshot) => {
    updatedAtRef.current = snapshot.updatedAt;
    setProducts(withCatalogPhotos(snapshot.products));
  };

  const publishProducts = async (next: ProductItem[]) => {
    publishingRef.current = true;
    setProducts(next);
    try {
      const result = await publishSharedCatalog(next, false);
      if (result.ok && result.snapshot) {
        updatedAtRef.current = result.snapshot.updatedAt;
        return true;
      }
      if (result.snapshot) adoptSnapshot(result.snapshot);
      return false;
    } finally {
      publishingRef.current = false;
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    let cancelled = false;

    const pullShared = async () => {
      if (publishingRef.current) return;
      const remote = await fetchSharedCatalog();
      if (cancelled || publishingRef.current) return;
      if (remote.ok && remote.snapshot && remote.snapshot.updatedAt !== updatedAtRef.current) {
        adoptSnapshot(remote.snapshot);
      }
    };

    void pullShared();
    const intervalId = window.setInterval(() => {
      if (document.visibilityState !== 'visible' || adminOpenRef.current) return;
      void pullShared();
    }, 10000);
    const onVisible = () => {
      if (document.visibilityState === 'visible' && !adminOpenRef.current) void pullShared();
    };
    window.addEventListener('focus', onVisible);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    if (!gameOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setGameOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameOpen]);

  useEffect(() => {
    setSelectedProduct((current) => {
      if (!current) return current;
      const next = products.find((item) => item.id === current.id) || null;
      if (!next) return null;
      return JSON.stringify(next) === JSON.stringify(current) ? current : next;
    });
  }, [products]);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrandClick = () => {
    const now = Date.now();
    const recent = brandTapTimesRef.current.filter((t) => now - t < 4000);
    recent.push(now);
    brandTapTimesRef.current = recent;

    if (recent.length >= 3) {
      brandTapTimesRef.current = [];
      setMobileMenuOpen(false);
      setAdminAuthOpen(true);
      return;
    }

    if (activePage !== 'home') {
      navigateTo('home');
    } else if (recent.length === 1 && window.scrollY > 20) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetDefaults = () => publishProducts(PRODUCTS);

  const openCustomOrder = (projectTitle?: string, colorId?: string) => {
    setSelectedProduct(null);
    setGameOpen(false);
    setOrderInitialProject(projectTitle);
    setOrderInitialColor(colorId);
    setOrderModalOpen(true);
  };

  const openProduct = (product: ProductItem) => {
    if (product.id === 'marble-run-deluxe' || product.playableOnPage) {
      setSelectedProduct(null);
      setGameOpen(true);
      return;
    }
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900 overflow-x-hidden">
      {/* Sleek Studio Top Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_-4px_rgba(15,23,42,0.06)]">
        {/* Subtle Vibrant Studio Accent Hairline */}
        <div className="h-[3px] w-full bg-gradient-to-r from-indigo-600 via-amber-400 to-rose-500" />

        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark (3 rapid taps opens Admin prompt) */}
          <button
            type="button"
            onPointerUp={(event) => {
              if (event.pointerType === 'mouse') return;
              brandTouchCountedRef.current = true;
              handleBrandClick();
            }}
            onClick={() => {
              if (brandTouchCountedRef.current) {
                brandTouchCountedRef.current = false;
                return;
              }
              handleBrandClick();
            }}
            className="font-display text-base sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 touch-manipulation select-none py-1.5 pr-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-indigo-600 to-amber-400 shrink-0" />
            Reyansh&apos;s 3D Lab
          </button>

          {/* Zone 2: 5 Single-Line Text Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-slate-600">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`px-3.5 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? item.activeColor
                      : 'hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openCustomOrder()}
              className="px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full shadow-sm hover:shadow-md hover:from-indigo-700 hover:to-blue-700 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              Order Custom 3D
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden min-w-[42px] min-h-[42px] flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 cursor-pointer transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 py-3 grid grid-cols-1 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer min-h-[44px] ${
                  activePage === item.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50/80 text-slate-800 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Active Page View */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            products={products}
            onNavigate={navigateTo}
            onSelectProduct={openProduct}
            onOpenCustomOrder={openCustomOrder}
            onPlayGame={() => setGameOpen(true)}
          />
        )}
        {activePage === 'products' && (
          <ProductsPage
            products={products}
            onSelectProduct={openProduct}
            onOpenCustomOrder={openCustomOrder}
          />
        )}
        {activePage === 'behind-the-scenes' && (
          <BehindTheScenesPage
            onNavigate={navigateTo}
            onOpenCustomOrder={() => openCustomOrder()}
          />
        )}
        {activePage === 'about' && (
          <AboutPage
            onNavigate={navigateTo}
            onOpenCustomOrder={() => openCustomOrder()}
          />
        )}
        {activePage === 'reviews' && (
          <ReviewsPage products={products} onOpenCustomOrder={() => openCustomOrder()} />
        )}
      </main>

      {/* Refined Studio Footer */}
      <footer className="border-t border-slate-800 bg-[#0B1120] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-slate-400">
          <div className="space-y-1.5">
            <p className="font-display text-base font-extrabold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Reyansh&apos;s 3D Lab
            </p>
            <p>Designed &amp; 3D printed in plant-safe PLA by a 14-year-old maker.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="text-slate-300 hover:text-amber-300 font-medium transition-colors cursor-pointer whitespace-nowrap py-1"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOrderProduct={(title, colorId) => openCustomOrder(title, colorId)}
      />

      {gameOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setGameOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Chain-Lift Marble Run game"
            className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setGameOpen(false)}
              aria-label="Close marble run game"
              className="absolute top-3 right-3 z-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white hover:bg-slate-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <MarbleRunGame
              onRequestCustomGame={() =>
                openCustomOrder('Custom Motorized Marble Run Game', 'toy-red')
              }
            />
          </div>
        </div>
      )}

      <CustomOrderModal
        isOpen={orderModalOpen}
        initialProject={orderInitialProject}
        initialColorId={orderInitialColor}
        onClose={() => setOrderModalOpen(false)}
      />

      <AdminAuthModal
        isOpen={adminAuthOpen}
        onClose={() => setAdminAuthOpen(false)}
        onAuthenticated={() => {
          setAdminAuthOpen(false);
          void (async () => {
            adminOpenRef.current = true;
            if (!publishingRef.current) {
              const remote = await fetchSharedCatalog();
              if (remote.ok && remote.snapshot && remote.snapshot.updatedAt !== updatedAtRef.current) {
                adoptSnapshot(remote.snapshot);
              }
            }
            setAdminDashboardOpen(true);
          })();
        }}
      />

      <AdminDashboardModal
        isOpen={adminDashboardOpen}
        products={products}
        onUpdateProducts={publishProducts}
        onResetDefaults={handleResetDefaults}
        onClose={() => {
          adminOpenRef.current = false;
          setAdminDashboardOpen(false);
        }}
      />
    </div>
  );
}
