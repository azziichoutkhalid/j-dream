import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { InlineWidget } from 'react-calendly';
import { useApp } from '../context/AppContext';
import { IMAGES, CALENDLY_URL } from '../data/translations';

const REGION_VALUES = ['africa', 'canada', 'usa', 'other'];

export default function HomePage() {
  const { lang, t, openCalendly, setQuizPresetRegion } = useApp();
  const navigate = useNavigate();

  const home = t.home;
  const featuredMentors = t.mentors.mentorsList;

  const handleRegionQuickStart = (regionValue) => {
    setQuizPresetRegion(regionValue);
    navigate('/quiz');
  };

  return (
    <main id="top">
      {/* PART 1: FUTURISTIC JAPAN (AKIHABARA & SHIBUYA) */}
      <section className="relative bg-dark-surface text-dark-on-surface shibuya-hero-glow overflow-hidden border-b border-dark-outline">
        <div
          aria-hidden="true"
          className="hidden xl:block jp-watermark absolute right-4 top-10 font-jp font-light text-[68px] tracking-widest text-dark-on-surface/10 select-none"
        >
          日本留学
        </div>

        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Hero Copy (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            {/* Eyebrow Badge */}
            <span
              role="status"
              className="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-sm bg-dark-surface-container text-shibuya-amber border border-dark-outline font-mono text-mono-md"
            >
              <span
                className="inline-block w-2 h-2 rounded-full bg-neon-vermilion"
                aria-hidden="true"
              />
              <span>{home.eyebrow}</span>
            </span>

            {/* Headline */}
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
              {home.title}
            </h1>

            {/* Subheadline */}
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              {home.sub}
            </p>

            {/* Dual Primary CTAs */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                to="/quiz"
                className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <span>{home.ctaQuiz}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>

              <button
                type="button"
                onClick={() => openCalendly({ mode: 'default' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full border border-dark-outline bg-dark-surface-container text-dark-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-dark-on-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-on-surface"
              >
                <span
                  className="material-symbols-outlined text-title-md text-cyber-cyan"
                  aria-hidden="true"
                >
                  calendar_month
                </span>
                <span>{home.ctaCall}</span>
              </button>
            </div>
          </div>

          {/* Hero Right Visual: Dynamic Bento Collage (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-gutter-md">
            {/* Tokyo Nightscape Card (spans 2 cols) */}
            <div className="col-span-2 relative rounded-lg overflow-hidden border border-dark-outline bg-dark-surface-container shibuya-neon-card">
              <img
                src={IMAGES.shibuyaNightscape}
                alt="Shibuya Crossing in Tokyo illuminated at night"
                className="w-full h-56 md:h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/40 to-transparent" />
              <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md flex items-end justify-between gap-gutter-sm">
                <div>
                  <span className="font-mono text-mono-sm text-cyber-cyan">
                    {home.heroCardEyebrow}
                  </span>
                  <p className="font-headline text-title-md text-dark-on-surface">
                    {home.heroCardTitle}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-sm bg-dark-surface border border-dark-outline font-mono text-mono-md text-shibuya-amber tabular-nums">
                  {home.heroCardYears}
                </span>
              </div>
            </div>

            {/* Alumni Acceptance Badge Card */}
            <div className="bg-dark-surface-container border border-dark-outline rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-emerald-tier"
                aria-hidden="true"
              >
                workspace_premium
              </span>
              <div>
                <p className="font-headline text-title-lg text-dark-on-surface tabular-nums">
                  {home.tuitionTitle}
                </p>
                <p className="font-label text-label-md text-dark-on-surface-variant">
                  {home.tuitionSub}
                </p>
              </div>
            </div>

            {/* Floating Scholarship Counter Card */}
            <div className="bg-dark-surface-container border border-dark-outline rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-cyber-cyan">{home.stipendEyebrow}</span>
              <div>
                <p className="font-headline text-title-lg text-shibuya-amber tabular-nums">
                  ¥144,000
                  <span className="font-mono text-mono-md text-dark-on-surface-variant">
                    {home.stipendUnit}
                  </span>
                </p>
                <p className="font-label text-label-md text-dark-on-surface-variant">
                  {home.stipendSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCHOLARSHIP TRUST BAR */}
      <section
        aria-label="Supported Scholarships"
        className="bg-dark-surface-container border-b border-dark-outline text-dark-on-surface"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {home.trustBar.map((item) => (
            <div
              key={item.name}
              className="flex flex-col items-start gap-gutter-xs px-gutter-md py-3 rounded-md bg-dark-surface border border-dark-outline"
            >
              <span className="font-headline text-title-md text-dark-on-surface">{item.name}</span>
              <span className={`font-mono text-mono-sm ${item.color}`}>{item.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PART 2: NATURE IN JAPAN (MOUNT FUJI & ARASHIYAMA BAMBOO) */}
      <div className="relative overflow-hidden border-b border-light-outline">
        <img
          src={IMAGES.japanNatureBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-emerald-tint/90" />

        {/* 3. "WHY JAPAN?" OPPORTUNITIES INTRO */}
        <section className="relative z-10 text-light-on-surface py-section border-b border-light-outline">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-mono text-mono-md text-deep-emerald">{home.whyEyebrow}</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  {home.whyTitle}
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface max-w-md text-pretty">
                {home.whySub}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {home.whyCards.map((card) => (
                <article
                  key={card.title}
                  className="h-full bg-light-surface-container border border-light-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <div
                    className={`w-11 h-11 rounded-md ${card.iconWrap} flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {card.icon}
                    </span>
                  </div>
                  <header className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {card.title}
                    </h3>
                    <p className={`font-mono text-mono-sm ${card.tagColor}`}>{card.tag}</p>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {card.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. "HOW J-DREAM SUPPORTS YOU" (5-Step Horizontal Roadmap) */}
        <section className="relative z-10 text-light-on-surface py-section">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-md text-deep-emerald">
                {home.roadmapEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                {home.roadmapTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
              {home.roadmapSteps.map((step) => (
                <div
                  key={step.num}
                  className="h-full bg-light-surface-container border border-light-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <span className="self-start px-2.5 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-mono text-mono-md tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* PART 3: CULTURE & TRADITION IN JAPAN (KYOTO HERITAGE & TORII) */}
      <div className="relative overflow-hidden border-b border-light-outline">
        <img
          src={IMAGES.japanCultureBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-light-surface/90" />

        {/* 5. ALUMNI PROOF STRIP */}
        <section className="relative z-10 text-light-on-surface py-section border-b border-light-outline">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-mono text-mono-md text-light-secondary">
                  {home.alumniEyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  {home.alumniTitle}
                </h2>
              </div>
              <div className="flex flex-col items-start md:items-end gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  {home.alumniMeta}
                </span>
                <Link
                  to="/mentors"
                  className="font-label text-label-md text-light-primary hover:underline"
                >
                  {home.alumniSeeAll}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-gutter-md items-stretch">
              {featuredMentors.map((mentor) => {
                const badgeClasses =
                  mentor.badgeTone === 'gold'
                    ? 'bg-gold-tint text-rich-gold border-gold-tier'
                    : mentor.badgeTone === 'indigo'
                      ? 'bg-platinum-tint text-light-secondary border-light-secondary/40'
                      : 'bg-emerald-tint text-deep-emerald border-emerald-tier';
                return (
                  <article
                    key={mentor.id}
                    className="h-full bg-light-surface-container border border-light-outline rounded-lg overflow-hidden flex flex-col"
                  >
                    <img
                      src={mentor.image}
                      alt={`${mentor.name}, ${mentor.badge}`}
                      className="w-full h-60 object-cover object-top"
                    />
                    <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between">
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-xs">
                          <h3 className="font-headline text-title-md text-light-on-surface">
                            {mentor.name}
                          </h3>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                            {mentor.origin}
                          </span>
                        </div>
                        <p className="font-body text-label-md text-light-on-surface-variant">
                          {mentor.universityShort}
                        </p>
                      </div>
                      <div className="pt-gutter-sm border-t border-light-outline flex items-center justify-between gap-gutter-xs">
                        <span
                          className={`px-2.5 py-1 rounded-sm border font-label text-label-sm ${badgeClasses}`}
                        >
                          {mentor.badge}
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant">
                          {mentor.languages}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. PARENT CALLOUT BANNER */}
        <section className="relative z-10 text-light-on-surface py-gutter-xl">
          <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
            <div className="bg-light-surface-container border border-light-outline rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
              <div className="flex items-start gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-emerald-tint text-bamboo-sage flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    verified_user
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-bamboo-sage">
                    {home.parentBannerEyebrow}
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                    {home.parentBannerTitle}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    {home.parentBannerDesc}
                  </p>
                </div>
              </div>

              <Link
                to="/parents"
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-7 py-3 rounded-full border border-light-secondary text-light-secondary bg-light-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary hover:text-light-on-secondary whitespace-nowrap"
              >
                <span>{home.parentBannerCta}</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* 7. BOTTOM CONVERSION BAND (Split Quiz Preview + Standard Palette Live Inline Calendly) */}
      <section className="bg-dark-surface text-dark-on-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {/* Left: Quick Eligibility Quiz Preview Card */}
          <article className="h-full bg-dark-surface-container border border-dark-outline rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-md text-cyber-cyan">
                {home.quizPreviewEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
                {home.quizPreviewTitle}
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {home.quizPreviewDesc}
              </p>
              <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
                {home.quizPreviewRegions.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => handleRegionQuickStart(REGION_VALUES[idx])}
                    className="text-left px-gutter-md py-3 rounded-md bg-dark-surface border border-dark-outline hover:border-cyber-cyan font-label text-label-md text-dark-on-surface transition-colors duration-state-change flex items-center justify-between"
                  >
                    <span>{label}</span>
                    <span
                      className="material-symbols-outlined text-[18px] text-cyber-cyan/70"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <footer className="pt-gutter-md border-t border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                {home.quizPreviewTime}
              </span>
              <Link
                to="/quiz"
                className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:opacity-90 whitespace-nowrap"
              >
                <span>{home.quizPreviewCta}</span>
              </Link>
            </footer>
          </article>

          {/* Right: Live Inline Calendly Widget (Standard Color Palette) */}
          <article className="h-full bg-light-surface-container text-light-on-surface border border-light-outline rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-md text-light-primary">
                  {home.calendlyPreviewEyebrow}
                </span>
                <span className="px-2.5 py-1 rounded-sm bg-emerald-tint text-deep-emerald font-label text-label-sm whitespace-nowrap">
                  {home.calendlyPreviewLang}
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                {home.calendlyPreviewTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {home.calendlyPreviewDesc}
              </p>
            </div>

            <div className="rounded-md overflow-hidden border border-light-outline bg-white">
              <InlineWidget
                url={CALENDLY_URL}
                styles={{ height: '580px', minWidth: '280px' }}
                utm={{
                  utmSource: 'j-dream-web',
                  utmMedium: 'inline-home',
                  utmCampaign: 'home-conversion-band',
                  utmContent: lang,
                }}
              />
            </div>

            <footer className="pt-gutter-sm border-t border-light-outline flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                {home.calendlyPreviewNote}
              </span>
              <button
                type="button"
                onClick={() => openCalendly({ mode: 'default', contextLabel: 'home-bottom' })}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change hover:opacity-90 whitespace-nowrap"
              >
                <span>{home.calendlyPreviewCta}</span>
              </button>
            </footer>
          </article>
        </div>
      </section>
    </main>
  );
}
