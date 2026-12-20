import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { NuzulLogo } from '../common/NuzulLogo';

export const Navbar: React.FC = () => {
  const { lang, setLang, cartCount, setIsCartOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const drawerRef = useRef<HTMLDivElement>(null);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { name: lang === 'ar' ? 'الاستضافة والسيرفرات' : 'Hosting & Servers', href: '/hosting' },
    { name: lang === 'ar' ? 'الخدمات المؤسسية' : 'Enterprise Services', href: '/services' },
    { name: lang === 'ar' ? 'الأسعار' : 'Pricing', href: '/pricing' },
    { name: lang === 'ar' ? 'أعمالنا' : 'Case Studies', href: '/case-studies' },
  ];

  const isActive = (href: string) => location.pathname.startsWith(href);
  const toggleLang = () => setLang(lang === 'ar' ? 'en' : 'ar');

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Escape closes the drawer; Tab is trapped inside it while open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileMenuBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (e.shiftKey && (active === first || !drawerRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !drawerRef.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    drawerRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-header-glass border-b border-token">
      <a
        href="#main-content"
        data-testid="skip-to-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:inline-flex focus:items-center focus:rounded-lg focus:bg-accent focus:text-accent-contrast focus:text-sm focus:font-bold"
      >
        {lang === 'ar' ? 'انتقل للمحتوى' : 'Skip to main content'}
      </a>

      <div className="container-nuzul h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          data-testid="header-logo-link"
          className="inline-flex items-center min-h-[44px] rounded-lg shrink-0"
          aria-label={lang === 'ar' ? 'نُزُل تِك — الرئيسية' : 'Nuzul Tech — Home'}
        >
          <NuzulLogo size={28} variant="light" />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label={lang === 'ar' ? 'التنقل' : 'Main navigation'}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              data-testid={`nav-link-${link.href.replace('/', '')}`}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`inline-flex items-center min-h-[44px] text-[0.9375rem] font-medium transition-colors ${
                isActive(link.href) ? 'text-main' : 'text-muted hover-text-main'
              }`}
            >
              <span className={isActive(link.href) ? 'border-b-2 border-accent pb-0.5' : 'pb-0.5 border-b-2 border-transparent'}>
                {link.name}
              </span>
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {cartCount > 0 && (
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              data-testid="header-cart-btn"
              aria-label={lang === 'ar' ? `سلة الطلبات (${cartCount})` : `Order cart (${cartCount})`}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-semibold text-main rounded-lg border border-token hover-surface-2 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="num">{cartCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleLang}
            data-testid="lang-toggle-btn"
            lang={lang === 'ar' ? 'en' : 'ar'}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 text-sm font-semibold text-muted hover-text-main rounded-lg transition-colors"
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>

          <Link
            to="/contact"
            data-testid="header-primary-cta"
            className="btn-primary px-5 text-sm"
          >
            {lang === 'ar' ? 'اطلب عرض سعر' : 'Request a Quote'}
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-1">
          <button
            type="button"
            onClick={toggleLang}
            data-testid="mobile-lang-toggle-btn"
            lang={lang === 'ar' ? 'en' : 'ar'}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2 text-sm font-semibold text-muted"
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
          <button
            ref={mobileMenuBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            data-testid="mobile-menu-toggle-btn"
            className="inline-flex items-center justify-center w-11 h-11 text-main rounded-lg border border-token hover-surface-2 transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? 'القائمة' : 'Navigation menu'}
          data-testid="mobile-nav-drawer"
          className="lg:hidden absolute inset-x-0 top-16 bg-surface border-b border-token shadow-[var(--shadow-elevated)]"
        >
          <div className="container-nuzul py-4">
            <nav className="flex flex-col" aria-label={lang === 'ar' ? 'التنقل' : 'Mobile navigation'}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`min-h-[48px] flex items-center border-b border-token text-base font-medium ${
                    isActive(link.href) ? 'text-accent' : 'text-main'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="pt-4 flex flex-col gap-2">
              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsCartOpen(true);
                  }}
                  data-testid="drawer-cart-btn"
                  className="btn-secondary w-full text-sm"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'سلة الطلبات' : 'Order cart'}</span>
                  <span className="num">({cartCount})</span>
                </button>
              )}
              <Link to="/contact" data-testid="drawer-primary-cta" className="btn-primary w-full text-sm">
                {lang === 'ar' ? 'اطلب عرض سعر' : 'Request a Quote'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
