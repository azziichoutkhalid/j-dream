import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { lang, setLang, t, openCalendly } = useApp();

  return (
    <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        {/* Col 1: Brand + Mission */}
        <div className="flex flex-col gap-gutter-sm">
          <div className="inline-flex items-center gap-gutter-sm">
            <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#141B2D" stroke="#25304A" strokeWidth="1" />
              <circle cx="18" cy="14" r="6" fill="#FF3B5C" />
              <path
                d="M9 12H27M11 16.5H25M13.5 16.5V27M22.5 16.5V27"
                stroke="#F9FAFB"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-title-lg text-dark-on-surface">J-Dream</span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
            {t.footer.mission}
          </p>
        </div>

        {/* Col 2: Flagship Scholarships */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-shibuya-amber">
            {t.footer.scholarshipsTitle}
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            {t.footer.scholarships.map((item) => (
              <li key={item}>
                <Link to="/packages" className="hover:text-dark-on-surface transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Quick Links */}
        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-shibuya-amber">{t.footer.linksTitle}</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            <li>
              <Link to="/" className="hover:text-dark-on-surface transition-colors">
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/packages" className="hover:text-dark-on-surface transition-colors">
                {t.nav.packages}
              </Link>
            </li>
            <li>
              <Link to="/mentors" className="hover:text-dark-on-surface transition-colors">
                {t.nav.mentors}
              </Link>
            </li>
            <li>
              <Link to="/quiz" className="hover:text-dark-on-surface transition-colors">
                {t.nav.quiz}
              </Link>
            </li>
            <li>
              <Link to="/parents" className="hover:text-dark-on-surface transition-colors">
                {t.footer.parentLink}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact + Calendly + EN/FR */}
        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md text-shibuya-amber">{t.footer.connectTitle}</h3>
          <p className="font-mono text-mono-md text-dark-on-surface-variant">
            admissions@j-dream.org
          </p>
          <button
            type="button"
            onClick={() => openCalendly({ mode: 'default' })}
            className="px-5 py-2 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md hover:opacity-90 transition-opacity"
          >
            {t.footer.bookCta}
          </button>
          <div
            role="group"
            aria-label="Footer language switcher"
            className="mt-1 inline-flex items-center p-1 rounded-full bg-dark-surface-container border border-dark-outline"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={
                lang === 'en'
                  ? 'px-3 py-0.5 rounded-full bg-dark-primary text-dark-on-primary font-mono text-mono-sm'
                  : 'px-3 py-0.5 rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-mono text-mono-sm'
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
                  ? 'px-3 py-0.5 rounded-full bg-dark-primary text-dark-on-primary font-mono text-mono-sm'
                  : 'px-3 py-0.5 rounded-full text-dark-on-surface-variant hover:text-dark-on-surface font-mono text-mono-sm'
              }
            >
              FR
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-outline/70">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-dark-on-surface-variant font-mono text-mono-sm">
          <span>{t.footer.copyright}</span>
          <span>TOKYO • KYOTO • MONTREAL • NAIROBI • CASABLANCA</span>
        </div>
      </div>
    </footer>
  );
}
