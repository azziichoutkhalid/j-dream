import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { InlineWidget } from 'react-calendly';
import { useApp } from '../context/AppContext';
import { CALENDLY_URL } from '../data/translations';

const DEFAULT_ANSWERS = {
  region: 'africa',
  education: 'bachelors',
  target_degree: 'masters',
  gpa: 'top',
  language: 'english',
  timeline: 'urgent',
};

function computeDiagnostic(answers, quizCopy) {
  const { region, target_degree, gpa, timeline } = answers;

  // Compute match score
  let score = 88;
  if (gpa === 'top') score += 7;
  else if (gpa === 'high') score += 4;
  else if (gpa === 'solid') score += 1;
  else score -= 4;

  if (region === 'africa' || region === 'canada' || region === 'usa') score += 2;
  if (timeline === 'urgent') score += 1;
  score = Math.min(97, Math.max(76, score));

  // Choose primary & secondary tracks
  let primaryKey = 'mext';
  let secondaryKey = 'uni';

  if (region === 'africa' && target_degree !== 'phd') {
    primaryKey = 'mext';
    secondaryKey = 'jica';
  } else if (region === 'africa' && target_degree === 'phd') {
    primaryKey = 'mext';
    secondaryKey = 'uni';
  } else if (region === 'canada' || region === 'usa') {
    primaryKey = 'mext';
    secondaryKey = gpa === 'below' ? 'jasso' : 'uni';
  } else {
    primaryKey = 'mext';
    secondaryKey = 'jasso';
  }

  // Recommend package aligned with Packages page (Gold = Strategy, Platinum = Full App, Emerald = VIP)
  let pkgKey = 'platinum';
  if (timeline === 'exploring') {
    pkgKey = 'gold';
  } else if (target_degree === 'phd' || gpa === 'below' || timeline === 'urgent') {
    pkgKey = target_degree === 'phd' || gpa === 'below' ? 'emerald' : 'platinum';
  }

  const primaryTrack = quizCopy.tracks[primaryKey];
  const secondaryTrack = quizCopy.tracks[secondaryKey];

  const shortA = secondaryKey === 'jica' ? 'JICA ABE' : primaryTrack.title;
  const shortB = secondaryKey === 'jica' ? 'MEXT Research' : secondaryTrack.title;

  return {
    score,
    headline: quizCopy.matchHeadline(shortA, shortB),
    primaryTrack,
    secondaryTrack,
    pkgKey,
    pkgName: quizCopy.pkgNames[pkgKey],
  };
}

export default function EligibilityQuizPage() {
  const { t, openCalendly, quizPresetRegion, setQuizPresetRegion } = useApp();
  const q = t.quiz;

  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState(() => ({
    ...DEFAULT_ANSWERS,
    ...(quizPresetRegion ? { region: quizPresetRegion } : {}),
  }));

  useEffect(() => {
    if (quizPresetRegion) {
      setAnswers((prev) => ({ ...prev, region: quizPresetRegion }));
      setShowResult(false);
      setCurrentStep(1);
      setQuizPresetRegion(null);
    }
  }, [quizPresetRegion, setQuizPresetRegion]);

  const totalSteps = q.steps.length;
  const stepData = q.steps[currentStep];
  const progressPct = showResult ? 100 : Math.round(((currentStep + 1) / totalSteps) * 100);

  const diagnostic = useMemo(() => computeDiagnostic(answers, q), [answers, q]);

  const handleSelectOption = (value) => {
    setAnswers((prev) => ({ ...prev, [stepData.id]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setShowResult(false);
  };

  const pkgBadgeClasses =
    diagnostic.pkgKey === 'emerald'
      ? 'bg-emerald-tint text-deep-emerald border-emerald-tier'
      : diagnostic.pkgKey === 'platinum'
        ? 'bg-platinum-tint text-platinum-slate border-platinum-border'
        : 'bg-gold-tint text-rich-gold border-gold-tier';

  return (
    <main id="top" className="akiba-grid flex-1 py-12 md:py-16 bg-dark-surface text-dark-on-surface">
      <div className="max-w-3xl mx-auto px-gutter-md flex flex-col gap-gutter-lg">
        {/* Intro Header */}
        <div className="flex flex-col gap-gutter-xs text-center items-center">
          <span className="font-mono text-mono-md text-cyber-cyan">{q.eyebrow}</span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            {q.title}
          </h1>
        </div>

        {/* Focused Quiz Container */}
        <section className="bg-dark-surface-container border border-cyber-cyan rounded-lg p-gutter-lg md:p-gutter-xl akiba-glow flex flex-col gap-gutter-lg">
          {/* Top HUD */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                {q.stepOf(showResult ? totalSteps : currentStep + 1, totalSteps)}
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-dark-surface border border-cyber-cyan font-mono text-mono-sm text-cyber-cyan tabular-nums">
                {q.analyzedPct(progressPct)}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-dark-surface overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyber-cyan to-akiba-magenta rounded-full transition-all duration-surface-enter"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Question Step View OR Instant Diagnostic Dashboard */}
          {!showResult ? (
            <div className="flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-md text-dark-on-surface">
                {stepData.q}
              </h2>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
                role="radiogroup"
                aria-label={stepData.q}
              >
                {stepData.opts.map((opt) => {
                  const selected = answers[stepData.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelectOption(opt.value)}
                      className={
                        selected
                          ? 'text-left p-gutter-md rounded-md border border-cyber-cyan bg-dark-surface text-dark-on-surface font-label text-label-lg flex items-center justify-between gap-2 shadow-[0_0_16px_rgba(0,240,255,0.16)] transition-all duration-state-change'
                          : 'text-left p-gutter-md rounded-md border border-dark-outline bg-dark-surface text-dark-on-surface font-label text-label-lg hover:border-cyber-cyan flex items-center justify-between gap-2 transition-all duration-state-change'
                      }
                    >
                      <span>{opt.label}</span>
                      {selected && (
                        <span
                          className="material-symbols-outlined text-title-md text-cyber-cyan shrink-0"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <footer className="pt-gutter-md border-t border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className="px-5 py-2.5 rounded-full border border-dark-outline text-dark-on-surface-variant hover:text-dark-on-surface hover:border-dark-on-surface-variant font-label text-label-md disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap transition-colors"
                >
                  {q.back}
                </button>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setShowResult(true)}
                    className="px-4 py-2.5 rounded-full text-cyber-cyan font-mono text-mono-sm hover:underline whitespace-nowrap"
                  >
                    {q.previewHud}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-7 py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-md hover:opacity-90 whitespace-nowrap transition-opacity"
                  >
                    {currentStep === totalSteps - 1 ? q.seeResults : q.nextStep}
                  </button>
                </div>
              </footer>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-lg">
              {/* Top Diagnostic Score Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-dark-surface border border-cyber-cyan">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-cyber-cyan tabular-nums">
                    {q.diagnosticPrefix(diagnostic.score)}
                  </span>
                  <h2 className="font-headline text-headline-md text-dark-on-surface">
                    {diagnostic.headline}
                  </h2>
                </div>
                <span
                  className={`px-3.5 py-1.5 rounded-sm border font-label text-label-md self-start sm:self-center whitespace-nowrap ${pkgBadgeClasses}`}
                >
                  {q.recommendedPrefix} {diagnostic.pkgName}
                </span>
              </div>

              {/* Recommended Scholarship Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="p-gutter-md rounded-md bg-dark-surface border border-dark-outline flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-emerald-tier">
                    {q.primaryTrackLabel}
                  </span>
                  <h3 className="font-headline text-title-md text-dark-on-surface">
                    {diagnostic.primaryTrack.title}
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {diagnostic.primaryTrack.desc}
                  </p>
                </div>
                <div className="p-gutter-md rounded-md bg-dark-surface border border-dark-outline flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-cyber-cyan">
                    {q.secondaryTrackLabel}
                  </span>
                  <h3 className="font-headline text-title-md text-dark-on-surface">
                    {diagnostic.secondaryTrack.title}
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {diagnostic.secondaryTrack.desc}
                  </p>
                </div>
              </div>

              {/* Embedded Live Calendly InlineWidget */}
              <div className="p-gutter-md rounded-md bg-dark-surface border border-dark-outline flex flex-col gap-gutter-md">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
                  <div>
                    <p className="font-headline text-title-md text-dark-on-surface">
                      {q.reviewTitle}
                    </p>
                    <p className="font-label text-label-md text-dark-on-surface-variant">
                      {q.reviewSub}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openCalendly({
                        mode: 'quiz',
                        contextLabel: `${diagnostic.score}% Match • ${diagnostic.pkgName}`,
                      })
                    }
                    className="px-5 py-2.5 rounded-full border border-cyber-cyan text-cyber-cyan font-label text-label-md hover:bg-cyber-cyan/10 transition-colors whitespace-nowrap"
                  >
                    {q.bookCta}
                  </button>
                </div>

                <div className="rounded-md overflow-hidden border border-dark-outline bg-white">
                  <InlineWidget
                    url={CALENDLY_URL}
                    styles={{ height: '620px', minWidth: '280px' }}
                    utm={{
                      utmSource: 'j-dream-web',
                      utmMedium: 'inline-quiz-results',
                      utmCampaign: diagnostic.pkgKey,
                      utmContent: `${diagnostic.score}pct-${answers.region}`,
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-on-surface underline"
                >
                  {q.restart}
                </button>
                <Link
                  to="/packages"
                  className="font-label text-label-md text-cyber-cyan hover:underline"
                >
                  {q.viewPackages}
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
