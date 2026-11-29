/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId, ProductItem } from './data/catalog';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { BehindTheScenesPage } from './pages/BehindTheScenesPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CustomOrderModal } from './components/CustomOrderModal';

const NAV_ITEMS: Array<{ id: PageId; label: string; activeColor: string }> = [
  { id: 'home', label: 'Home', activeColor: 'text-blue-600 border-blue-600' },
  { id: 'products', label: 'Products', activeColor: 'text-red-600 border-red-500' },
  { id: 'behind-the-scenes', label: 'Making Of', activeColor: 'text-emerald-700 border-emerald-500' },
  { id: 'about', label: 'About Leo', activeColor: 'text-amber-700 border-amber-500' },
  { id: 'reviews', label: 'Reviews', activeColor: 'text-indigo-600 border-indigo-600' },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderInitialProject, setOrderInitialProject] = useState<string | undefined>(undefined);
  const [orderInitialColor, setOrderInitialColor] = useState<string | undefined>(undefined);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCustomOrder = (projectTitle?: string, colorId?: string) => {
    setSelectedProduct(null);
    setOrderInitialProject(projectTitle);
    setOrderInitialColor(colorId);
    setOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-slate-900 overflow-x-hidden">
      {/* Crisp 3-Zone Top Bar with Toy-Block Bottom Border */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-slate-900">
        {/* Top Multi-Color Toy Accent Strip */}
        <div className="h-1.5 w-full grid grid-cols-4">
          <div className="bg-red-500" />
          <div className="bg-amber-400" />
          <div className="bg-blue-600" />
          <div className="bg-emerald-500" />
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-15 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-base sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Leo&apos;s 3D Lab
          </button>

          {/* Zone 2: 5 Single-Line Text Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? item.activeColor
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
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
              className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-amber-400 border-2 border-slate-900 rounded-xl shadow-[2px_2px_0px_#0F172A] hover:bg-amber-300 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
            >
              Order Custom 3D
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border-2 border-slate-900 bg-sky-100 text-slate-900 hover:bg-sky-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t-2 border-slate-900 bg-white px-4 py-3 grid grid-cols-1 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-bold border-2 transition-colors cursor-pointer min-h-[44px] ${
                  activePage === item.id
                    ? 'bg-blue-600 text-white border-slate-900 shadow-[2px_2px_0px_#0F172A]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-900'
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
            onNavigate={navigateTo}
            onSelectProduct={setSelectedProduct}
            onOpenCustomOrder={openCustomOrder}
          />
        )}
        {activePage === 'products' && (
          <ProductsPage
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
          <ReviewsPage onOpenCustomOrder={() => openCustomOrder()} />
        )}
      </main>

      {/* Colorful Maker Footer */}
      <footer className="border-t-2 border-slate-900 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-slate-300">
          <div className="space-y-1">
            <p className="font-display text-base font-extrabold text-amber-400">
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
                className="text-slate-200 hover:text-amber-300 font-semibold transition-colors cursor-pointer whitespace-nowrap py-1"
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
    </div>
  );
}
