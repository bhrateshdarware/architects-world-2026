import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS_INFO, MATERIAL_CATEGORIES } from '../data/catalog';
import logoImg from '../assets/logo.png';

export default function Navbar3D({
  currentPath,
  onNavigate,
  onNavigateToSection,
  onSelectCategory,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCategoryClick = (catId) => {
    setProductsOpen(false);
    setMobileOpen(false);
    onSelectCategory?.(catId);
    onNavigateToSection(`material-${catId}`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-5 sm:pt-6 pointer-events-none">
      {/* Warm Pale Chocolate -> Light Mocha gradient navbar aligned to max-w-[1200px] */}
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto max-w-[1200px] rounded-[15px] bg-gradient-to-r from-[#FAF6F0]/95 via-[#F1EAE0]/95 to-[#F5EEDB]/95 backdrop-blur-xl border transition-all duration-300 ${
          scrolled
            ? 'border-[#6B5140]/35 shadow-[0_18px_38px_-8px_rgba(61,43,31,0.26),0_6px_16px_-2px_rgba(107,81,64,0.16)]'
            : 'border-[#6B5140]/25 shadow-[0_12px_28px_-6px_rgba(61,43,31,0.18),0_4px_12px_-2px_rgba(107,81,64,0.12)]'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('/');
            }}
            className="flex items-center gap-3 group shrink-0"
          >
            <img
              src={logoImg}
              alt={`${BUSINESS_INFO.brandName} Logo`}
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="inline-flex flex-col">
              <span className="font-brand font-extrabold text-[16px] sm:text-[22px] tracking-[0.04em] sm:tracking-[0.05em] leading-none whitespace-nowrap bg-gradient-to-r from-[#2A1B12] via-[#7A583E] to-[#3B281B] bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
                {BUSINESS_INFO.brandName}
              </span>
              <span
                aria-label="Premium Quality & Innovative Designs"
                className="w-full flex items-center justify-between text-[7.5px] sm:text-[9px] font-semibold text-[#6B5140]/85 leading-none mt-1.5"
              >
                {'Premium Quality & Innovative Designs'.split('').map((ch, idx) =>
                  ch === ' ' ? (
                    <span key={idx} className="w-[2.5px] sm:w-[3.5px] shrink-0" aria-hidden="true" />
                  ) : (
                    <span key={idx} aria-hidden="true">
                      {ch}
                    </span>
                  )
                )}
              </span>
            </div>
          </a>

          {/* Right-Fitted Menu Links */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className={`text-[15px] font-medium transition-colors ${
                currentPath === '/'
                  ? 'text-[#4A3629] font-semibold'
                  : 'text-[#6B5140]/75 hover:text-[#3D2B1F]'
              }`}
            >
              Home
            </a>

            <a
              href="/about-us"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about-us');
              }}
              className={`text-[15px] font-medium transition-colors ${
                currentPath === '/about-us'
                  ? 'text-[#4A3629] font-semibold'
                  : 'text-[#6B5140]/75 hover:text-[#3D2B1F]'
              }`}
            >
              About Us
            </a>

            {/* Products / Materials Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductsOpen((v) => !v)}
                className="flex items-center gap-1.5 text-[15px] font-medium text-[#6B5140]/75 hover:text-[#3D2B1F] transition-colors"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    productsOpen ? 'rotate-180 text-[#6B5140]' : ''
                  }`}
                />
              </button>

              {productsOpen && (
                <div className="absolute right-0 top-full pt-4 w-[580px]">
                  <div className="rounded-[15px] bg-gradient-to-br from-[#FAF6F0] via-[#F1EAE0] to-[#F5EEDB] border border-[#6B5140]/25 shadow-[0_24px_60px_rgba(107,81,64,0.18)] p-4">
                    <div className="grid grid-cols-2 gap-1.5">
                      {MATERIAL_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleCategoryClick(cat.id)}
                          className="flex items-center justify-between text-left px-3 py-2.5 rounded-[10px] hover:bg-[#6B5140]/10 transition-colors group"
                        >
                          <span className="text-[13px] font-medium text-[#3D2B1F] group-hover:text-[#6B5140]">
                            {cat.name}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#6B5140]/45 group-hover:text-[#6B5140] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/catalogue"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/catalogue');
              }}
              className={`text-[15px] font-medium transition-colors ${
                currentPath === '/catalogue'
                  ? 'text-[#4A3629] font-semibold'
                  : 'text-[#6B5140]/75 hover:text-[#3D2B1F]'
              }`}
            >
              Catalogue
            </a>

            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/gallery');
              }}
              className={`text-[15px] font-medium transition-colors ${
                currentPath === '/gallery'
                  ? 'text-[#4A3629] font-semibold'
                  : 'text-[#6B5140]/75 hover:text-[#3D2B1F]'
              }`}
            >
              Gallery
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className={`text-[15px] font-medium transition-colors ${
                currentPath === '/contact'
                  ? 'text-[#4A3629] font-semibold'
                  : 'text-[#6B5140]/75 hover:text-[#3D2B1F]'
              }`}
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-[10px] border border-[#6B5140]/25 text-[#4A3629]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#6B5140]/15 px-5 py-4 space-y-2 bg-gradient-to-b from-[#F1EAE0] to-[#F5EEDB] rounded-b-[15px]">
            <div className="flex flex-col gap-1.5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/');
                }}
                className={`px-3 py-2 rounded-[10px] text-sm font-medium hover:bg-[#6B5140]/10 ${
                  currentPath === '/' ? 'text-[#4A3629] font-semibold' : 'text-[#6B5140]/80'
                }`}
              >
                Home
              </a>
              <a
                href="/about-us"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/about-us');
                }}
                className={`px-3 py-2 rounded-[10px] text-sm font-medium hover:bg-[#6B5140]/10 ${
                  currentPath === '/about-us'
                    ? 'text-[#4A3629] font-semibold'
                    : 'text-[#6B5140]/80'
                }`}
              >
                About Us
              </a>
              <a
                href="/#materials"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigateToSection('materials');
                }}
                className="px-3 py-2 rounded-[10px] text-sm font-medium text-[#6B5140]/80 hover:bg-[#6B5140]/10"
              >
                Products (Core Material Lines)
              </a>
              <a
                href="/catalogue"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/catalogue');
                }}
                className={`px-3 py-2 rounded-[10px] text-sm font-medium hover:bg-[#6B5140]/10 ${
                  currentPath === '/catalogue'
                    ? 'text-[#4A3629] font-semibold'
                    : 'text-[#6B5140]/80'
                }`}
              >
                Catalogue
              </a>
              <a
                href="/gallery"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/gallery');
                }}
                className={`px-3 py-2 rounded-[10px] text-sm font-medium hover:bg-[#6B5140]/10 ${
                  currentPath === '/gallery'
                    ? 'text-[#4A3629] font-semibold'
                    : 'text-[#6B5140]/80'
                }`}
              >
                Gallery
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('/contact');
                }}
                className={`px-3 py-2 rounded-[10px] text-sm font-medium hover:bg-[#6B5140]/10 ${
                  currentPath === '/contact'
                    ? 'text-[#4A3629] font-semibold'
                    : 'text-[#6B5140]/80'
                }`}
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
