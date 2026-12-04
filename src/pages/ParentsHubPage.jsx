import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ParentsHubPage() {
  const { t, openCalendly } = useApp();
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const p = t.parents;

  return (
    <main id="top">
      {/* 1. KYOTO SERENITY & TRUST HERO */}
      <section className="bg-light-surface text-light-on-surface py-12 md:py-16 border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-md text-bamboo-sage">{p.eyebrow}</span>
            <Link to="/" className="font-label text-label-md text-light-secondary hover:underline">
              {p.switchStudentTop}
            </Link>
          </div>

          <div className="flex flex-col items-start gap-gutter-md max-w-3xl">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-secondary text-balance">
              {p.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {p.sub}
            </p>
            <button
              type="button"
              onClick={() => openCalendly({ mode: 'parent' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                calendar_month
              </span>
              <span>{p.cta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. 4 CORE PILLAR SECTIONS */}
      <section className="bg-light-surface-container py-section border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Pillar 1: Safety & Quality of Life */}
          <article className="h-full bg-light-surface border border-light-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="px-3 py-1 rounded-sm bg-emerald-tint text-deep-emerald font-mono text-mono-sm">
                {p.pillars.safety.badge}
              </span>
              <span
                className="material-symbols-outlined text-headline-md text-bamboo-sage"
                aria-hidden="true"
              >
                shield
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-secondary">
              {p.pillars.safety.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {p.pillars.safety.desc}
            </p>
          </article>

          {/* Pillar 2: Financial Coverage & ROI */}
          <article className="h-full bg-light-surface border border-light-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="px-3 py-1 rounded-sm bg-emerald-tint text-deep-emerald font-mono text-mono-sm">
                {p.pillars.roi.badge}
              </span>
              <span
                className="material-symbols-outlined text-headline-md text-bamboo-sage"
                aria-hidden="true"
              >
                account_balance
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-secondary">
              {p.pillars.roi.title}
            </h2>
            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
              <div className="p-gutter-md rounded-md bg-light-surface-container border border-light-outline">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {p.pillars.roi.westernLabel}
                </span>
                <p className="font-headline text-title-lg text-light-primary tabular-nums mt-1">
                  {p.pillars.roi.westernVal}
                </p>
              </div>
              <div className="p-gutter-md rounded-md bg-emerald-tint border border-emerald-tier">
                <span className="font-mono text-mono-sm text-deep-emerald">
                  {p.pillars.roi.japanLabel}
                </span>
                <p className="font-headline text-title-lg text-deep-emerald tabular-nums mt-1">
                  {p.pillars.roi.japanVal}
                </p>
              </div>
            </div>
          </article>

          {/* Pillar 3: Transparent Timeline & Follow-Up */}
          <article className="h-full bg-light-surface border border-light-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="px-3 py-1 rounded-sm bg-emerald-tint text-deep-emerald font-mono text-mono-sm">
                {p.pillars.timeline.badge}
              </span>
              <span
                className="material-symbols-outlined text-headline-md text-bamboo-sage"
                aria-hidden="true"
              >
                timeline
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-secondary">
              {p.pillars.timeline.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {p.pillars.timeline.desc}
            </p>
            <div className="grid grid-cols-3 gap-gutter-xs pt-gutter-xs">
              {p.pillars.timeline.milestones.map((ms, idx) => (
                <div
                  key={ms}
                  className="p-2.5 rounded-sm bg-light-surface-container border border-light-outline text-center"
                >
                  <span
                    className={`font-mono text-mono-sm ${
                      idx === 2 ? 'text-deep-emerald' : 'text-light-secondary'
                    }`}
                  >
                    {ms}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* Pillar 4: Verified Mentor Credentials */}
          <article className="h-full bg-light-surface border border-light-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="px-3 py-1 rounded-sm bg-emerald-tint text-deep-emerald font-mono text-mono-sm">
                {p.pillars.credentials.badge}
              </span>
              <span
                className="material-symbols-outlined text-headline-md text-bamboo-sage"
                aria-hidden="true"
              >
                school
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-secondary">
              {p.pillars.credentials.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {p.pillars.credentials.desc}
            </p>
          </article>
        </div>
      </section>

      {/* 3. PARENT-SPECIFIC FAQ ACCORDION */}
      <section className="bg-light-surface py-section">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-bamboo-sage">{p.faqEyebrow}</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary">
              {p.faqTitle}
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {p.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-light-surface-container border border-light-outline rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-gutter-md text-left flex items-center justify-between gap-gutter-md font-headline text-title-md text-light-on-surface hover:bg-light-surface/60 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span
                      className="material-symbols-outlined text-title-lg text-bamboo-sage shrink-0"
                      aria-hidden="true"
                    >
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-gutter-md pb-gutter-md pt-1 font-body text-body-md text-light-on-surface-variant text-pretty border-t border-light-outline/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline">
            <Link to="/" className="font-label text-label-md text-light-secondary hover:underline">
              {p.switchStudentBottom}
            </Link>
            <button
              type="button"
              onClick={() => openCalendly({ mode: 'parent' })}
              className="px-7 py-3 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              {p.bottomCta}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
