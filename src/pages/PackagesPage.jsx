import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const TIER_STYLES = {
  gold: {
    card: 'bg-light-surface-container border border-gold-tier',
    price: 'text-rich-gold',
    divider: 'border-light-outline',
    icon: 'text-rich-gold',
    btn: 'border border-rich-gold bg-gold-tint text-rich-gold hover:bg-light-surface',
  },
  platinum: {
    card: 'bg-platinum-tint border-2 border-platinum-slate',
    price: 'text-platinum-slate',
    divider: 'border-platinum-border',
    icon: 'text-platinum-slate',
    btn: 'bg-light-primary text-light-on-primary hover:opacity-90',
  },
  emerald: {
    card: 'bg-light-surface-container border border-emerald-tier',
    price: 'text-deep-emerald',
    divider: 'border-light-outline',
    icon: 'text-deep-emerald',
    btn: 'bg-light-secondary text-light-on-secondary hover:opacity-90',
  },
};

export default function PackagesPage() {
  const { t, openCalendly } = useApp();
  const [matrixOpen, setMatrixOpen] = useState(true);
  const pkg = t.packages;

  return (
    <main id="top" className="relative overflow-hidden">
      {/* Subtle Kyoto Vertical Watermark */}
      <div
        aria-hidden="true"
        className="hidden xl:block jp-watermark absolute right-3 top-28 font-jp font-light text-[72px] tracking-widest text-light-on-surface/[0.06]"
      >
        京都奨学金
      </div>

      {/* 1. KYOTO MODERN PRESTIGE HEADER */}
      <section className="bg-light-surface text-light-on-surface pt-12 pb-10 border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-md text-light-primary">{pkg.eyebrow}</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              {pkg.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {pkg.sub}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-gutter-xs shrink-0">
            <span className="font-mono text-mono-sm text-light-secondary">{pkg.regionTag}</span>
            <button
              type="button"
              onClick={() => openCalendly({ mode: 'default' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-2.5 rounded-full border border-light-secondary text-light-secondary bg-light-surface-container font-label text-label-md hover:bg-light-surface transition-colors duration-state-change whitespace-nowrap"
            >
              <span>{pkg.headerCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. 3-COLUMN PRICING TIER GRID (GOLD, PLATINUM, EMERALD — V2 MINIMALIST) */}
      <section className="bg-light-surface py-section border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {pkg.tiers.map((tier) => {
            const st = TIER_STYLES[tier.id];
            return (
              <article
                key={tier.id}
                className={`h-full rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-lg ${st.card}`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface text-center">
                      {tier.name}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-xs">
                      {tier.desc}
                    </p>
                  </div>

                  <div
                    className={`py-gutter-sm border-y ${st.divider} flex items-center justify-center gap-gutter-xs`}
                  >
                    <span
                      className={`font-display text-headline-lg-mobile md:text-headline-lg tabular-nums ${st.price}`}
                    >
                      {tier.price}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-gutter-sm">
                        <span
                          className={`material-symbols-outlined text-title-md shrink-0 mt-0.5 ${st.icon}`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className={`pt-gutter-md border-t ${st.divider}`}>
                  <button
                    type="button"
                    onClick={() =>
                      openCalendly({
                        mode: 'package',
                        contextLabel: `${tier.name} (${tier.price})`,
                      })
                    }
                    className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-full font-label text-label-lg transition-colors duration-state-change ${st.btn}`}
                  >
                    <span>{tier.cta}</span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURE COMPARISON MATRIX TABLE */}
      <section className="bg-light-surface-container py-section border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-md text-light-secondary">
                {pkg.matrixEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {pkg.matrixTitle}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setMatrixOpen((v) => !v)}
              aria-expanded={matrixOpen}
              className="self-start sm:self-auto inline-flex items-center gap-gutter-xs px-5 py-2 rounded-full border border-light-outline bg-light-surface text-light-on-surface font-label text-label-md hover:border-light-secondary transition-colors"
            >
              <span>{matrixOpen ? pkg.matrixToggleHide : pkg.matrixToggleShow}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {matrixOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>
          </div>

          {matrixOpen && (
            <div className="overflow-x-auto border border-light-outline rounded-lg bg-light-surface">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline bg-light-surface-container">
                    <th scope="col" className="p-gutter-md font-label text-label-md text-light-on-surface">
                      {pkg.matrixHeaders[0]}
                    </th>
                    <th scope="col" className="p-gutter-md font-headline text-title-md text-rich-gold">
                      {pkg.matrixHeaders[1]}
                    </th>
                    <th scope="col" className="p-gutter-md font-headline text-title-md text-platinum-slate">
                      {pkg.matrixHeaders[2]}
                    </th>
                    <th scope="col" className="p-gutter-md font-headline text-title-md text-deep-emerald">
                      {pkg.matrixHeaders[3]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline font-body text-body-md text-light-on-surface">
                  {pkg.matrixRows.map((row) => (
                    <tr key={row[0]}>
                      <td className="p-gutter-md font-label text-label-md">{row[0]}</td>
                      <td className="p-gutter-md text-light-on-surface-variant">{row[1]}</td>
                      <td className="p-gutter-md text-light-on-surface-variant">{row[2]}</td>
                      <td className="p-gutter-md text-light-on-surface-variant">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* 4. UNSURE WHICH TIER? STRIP */}
      <section className="bg-light-surface py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="bg-dark-surface text-dark-on-surface border border-dark-outline rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-shibuya-amber">
                {pkg.unsureEyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-dark-on-surface">
                {pkg.unsureTitle}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {pkg.unsureDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <Link
                to="/quiz"
                className="px-6 py-3 rounded-full border border-dark-outline bg-dark-surface-container text-dark-on-surface font-label text-label-md hover:border-dark-on-surface transition-colors whitespace-nowrap"
              >
                {pkg.unsureQuizCta}
              </Link>
              <button
                type="button"
                onClick={() => openCalendly({ mode: 'default' })}
                className="px-6 py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                {pkg.unsureCallCta}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
