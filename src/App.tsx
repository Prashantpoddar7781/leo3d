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
import { CustomOrderModal } from './components/CustomOrderModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';

const STORAGE_KEY = 'leo3d_products_v1';

const loadSavedProducts = (): ProductItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fall back to default catalog
  }
  return PRODUCTS;
};

const NAV_ITEMS: Array<{ id: PageId; label: string; activeColor: string }> = [
  { id: 'home', label: 'Home', activeColor: 'text-indigo-600 bg-indigo-50/90' },
  { id: 'products', label: 'Products', activeColor: 'text-rose-600 bg-rose-50/90' },
  { id: 'behind-the-scenes', label: 'Making Of', activeColor: 'text-emerald-700 bg-emerald-50/90' },
  { id: 'about', label: 'About Leo', activeColor: 'text-amber-700 bg-amber-50/90' },
  { id: 'reviews', label: 'Reviews', activeColor: 'text-sky-700 bg-sky-50/90' },
];

export default function App() {
  const [products, setProducts] = useState<ProductItem[]>(loadSavedProducts);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderInitialProject, setOrderInitialProject] = useState<string | undefined>(undefined);
  const [orderInitialColor, setOrderInitialColor] = useState<string | undefined>(undefined);
  const [adminAuthOpen, setAdminAuthOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  const brandTapTimesRef = useRef<number[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrandClick = () => {
    const now = Date.now();
    const recent = brandTapTimesRef.current.filter((t) => now - t < 1600);
    recent.push(now);
    brandTapTimesRef.current = recent;

    if (recent.length >= 3) {
      brandTapTimesRef.current = [];
      setAdminAuthOpen(true);
      return;
    }

    navigateTo('home');
  };

  const handleResetDefaults = () => {
    setProducts(PRODUCTS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const openCustomOrder = (projectTitle?: string, colorId?: string) => {
    setSelectedProduct(null);
    setOrderInitialProject(projectTitle);
    setOrderInitialColor(colorId);
    setOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900 overflow-x-hidden">
      {/* Sleek Studio Top Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_-4px_rgba(15,23,42,0.06)]">
        {/* Subtle Vibrant Studio Accent Hairline */}
        <div className="h-[3px] w-full bg-gradient-to-r from-indigo-600 via-amber-400 to-rose-500" />

        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark (3 rapid clicks opens Admin prompt) */}
          <button
            type="button"
            onClick={handleBrandClick}
            className="font-display text-base sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-indigo-600 to-amber-400 shrink-0" />
            Leo&apos;s 3D Lab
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
            onSelectProduct={setSelectedProduct}
            onOpenCustomOrder={openCustomOrder}
          />
        )}
        {activePage === 'products' && (
          <ProductsPage
            products={products}
            onSelectProduct={setSelectedProduct}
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
              Leo&apos;s 3D Lab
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
          setAdminDashboardOpen(true);
        }}
      />

      <AdminDashboardModal
        isOpen={adminDashboardOpen}
        products={products}
        onUpdateProducts={setProducts}
        onResetDefaults={handleResetDefaults}
        onClose={() => setAdminDashboardOpen(false)}
      />
    </div>
  );
}
