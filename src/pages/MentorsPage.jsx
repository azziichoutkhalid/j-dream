import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function MentorsPage() {
  const { t, openCalendly } = useApp();
  const [activeFilter, setActiveFilter] = useState('all');
  const m = t.mentors;

  const filteredMentors =
    activeFilter === 'all'
      ? m.mentorsList
      : m.mentorsList.filter((mentor) => mentor.scholarships.includes(activeFilter));

  return (
    <main id="top" className="relative overflow-hidden">
      {/* Subtle Kyoto Vertical Watermark */}
      <div
        aria-hidden="true"
        className="hidden xl:block jp-watermark absolute right-3 top-24 font-jp font-light text-[72px] tracking-widest text-light-on-surface/[0.06]"
      >
        夢先輩
      </div>

      {/* 1. KYOTO EDITORIAL STORY HERO */}
      <section className="bg-light-surface text-light-on-surface py-12 md:py-16 border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-md text-light-primary">{m.eyebrow}</span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              {m.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {m.sub}
            </p>
          </div>

          <div className="lg:col-span-5 bg-light-secondary text-light-on-secondary rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-shibuya-amber">{m.founderEyebrow}</span>
            <p className="font-headline text-title-lg text-light-on-secondary text-balance">
              {m.founderQuote}
            </p>
            <span className="font-label text-label-md text-emerald-tint">{m.founderAuthor}</span>
          </div>
        </div>
      </section>

      {/* 2. IMPACT METRICS BAR */}
      <section aria-label="Impact Metrics" className="bg-light-surface-container border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {m.metrics.map((metric) => (
            <div
              key={metric}
              className="px-gutter-md py-3 rounded-md bg-light-surface border border-light-outline"
            >
              <p className="font-headline text-title-md text-light-secondary">{metric}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FILTERABLE ALUMNI MENTOR GRID */}
      <section className="bg-light-surface py-section border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-md text-light-primary">
                {m.directoryEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {m.directoryTitle}
              </h2>
            </div>

            {/* Interactive Scholarship Filter Pills */}
            <div
              role="group"
              aria-label="Filter mentors by scholarship"
              className="flex flex-wrap items-center gap-gutter-xs"
            >
              {m.filters.map((flt) => {
                const active = activeFilter === flt.id;
                return (
                  <button
                    key={flt.id}
                    type="button"
                    onClick={() => setActiveFilter(flt.id)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'px-4 py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md transition-colors duration-state-change'
                        : 'px-4 py-2 rounded-full border border-light-outline bg-light-surface-container text-light-on-surface font-label text-label-md hover:border-light-secondary transition-colors duration-state-change'
                    }
                  >
                    {flt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-gutter-md items-stretch">
            {filteredMentors.map((mentor) => (
              <article
                key={mentor.id}
                className="h-full bg-light-surface-container border border-light-outline rounded-lg overflow-hidden flex flex-col"
              >
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-full h-60 object-cover object-top"
                />
                <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className={`font-mono text-mono-sm ${mentor.tagColor}`}>
                      {mentor.tagLine}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {mentor.name}
                    </h3>
                    <p className="font-label text-label-md text-light-secondary">
                      {mentor.universityShort}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty pt-gutter-xs">
                      {mentor.quote}
                    </p>
                  </div>
                  <div className="pt-gutter-sm border-t border-light-outline flex items-center justify-between">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {mentor.languages}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR METHODOLOGY (2-Column Breakdown) */}
      <section className="bg-light-surface-container py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-md text-light-secondary">
              {m.methodologyEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              {m.methodologyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {m.pillars.map((pillar) => (
              <div
                key={pillar.tag}
                className="bg-light-surface border border-light-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className={`font-mono text-mono-sm ${pillar.tagColor}`}>{pillar.tag}</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-gutter-sm">
            <button
              type="button"
              onClick={() => openCalendly({ mode: 'default' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span>{m.cta}</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
