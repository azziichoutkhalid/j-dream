import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { lang, setLang, t, openCalendly } = useApp();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/packages', label: t.nav.packages },
    { path: '/mentors', label: t.nav.mentors },
    { path: '/quiz', label: t.nav.quiz, isQuiz: true },
  ];

  const isParentsActive = location.pathname === '/parents';

  return (
    <header className="sticky top-0 z-40 bg-dark-surface border-b border-dark-outline text-dark-on-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-4 flex items-center justify-between gap-gutter-md">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
        >
          <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="10" fill="#141B2D" stroke="#25304A" strokeWidth="1" />
            <circle cx="18" cy="14" r="6" fill="#FF3B5C" />
            <path
              d="M9 12H27M11 16.5H25M13.5 16.5V27M22.5 16.5V27"
              stroke="#F9FAFB"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col">
            <span className="font-display text-title-lg text-dark-on-surface leading-none">
              J-Dream
            </span>
            <span className="font-mono text-mono-sm text-dark-on-surface-variant">
              {t.brandSub}
            </span>
          </div>
        </Link>

        {/* Center: Primary Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-sm">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? `px-5 py-2 rounded-full bg-dark-surface-container border ${
                        item.isQuiz ? 'border-cyber-cyan' : 'border-dark-outline'
                      } font-label text-label-md text-dark-on-surface whitespace-nowrap transition-colors duration-state-change`
                    : 'px-5 py-2 rounded-full font-label text-label-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change whitespace-nowrap'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Cluster (Always Visible) */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {/* Persistent Parent Button */}
          <Link
            to="/parents"
            aria-current={isParentsActive ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center gap-gutter-xs px-5 py-2 rounded-full border font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap ${
              isParentsActive
                ? 'border-emerald-tier bg-bamboo-sage text-light-on-primary'
                : 'border-emerald-tier bg-dark-surface-container text-emerald-tint hover:border-dark-on-surface'
            }`}
          >
            <span
              className={`material-symbols-outlined text-title-md ${
                isParentsActive ? 'text-light-on-primary' : 'text-emerald-tier'
              }`}
              aria-hidden="true"
            >
              verified_user
            </span>
            <span>{t.nav.parents}</span>
          </Link>

          {/* Language Toggle EN | FR */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-1 rounded-full bg-dark-surface-container border border-dark-outline"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={
                lang === 'en'
                  ? 'px-3 py-1 rounded-full bg-dark-primary text-dark-on-primary font-mono text-mono-md transition-colors duration-state-change'
                  : 'px-3 py-1 rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-mono text-mono-md transition-colors duration-state-change'
              }
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={
                lang === 'fr'
                  ? 'px-3 py-1 rounded-full bg-dark-primary text-dark-on-primary font-mono text-mono-md transition-colors duration-state-change'
                  : 'px-3 py-1 rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-mono text-mono-md transition-colors duration-state-change'
              }
            >
              FR
            </button>
          </div>

          {/* Primary CTA Button */}
          <button
            type="button"
            onClick={() => openCalendly({ mode: isParentsActive ? 'parent' : 'default' })}
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary whitespace-nowrap"
          >
            {t.nav.cta}
          </button>

          {/* Mobile/Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline bg-dark-surface-container text-dark-on-surface hover:border-dark-on-surface-variant transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Responsive Dropdown Drawer for < lg */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-dark-outline bg-dark-surface-container px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
        >
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'px-4 py-2.5 rounded-md bg-dark-surface border border-dark-outline font-label text-label-md text-dark-on-surface'
                    : 'px-4 py-2.5 rounded-md font-label text-label-md text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface/60'
                }
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/parents"
            className="sm:hidden mt-1 inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-md border border-emerald-tier bg-dark-surface text-emerald-tint font-label text-label-md"
          >
            <span className="material-symbols-outlined text-title-md text-emerald-tier" aria-hidden="true">
              verified_user
            </span>
            <span>{t.nav.parents}</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
