import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function MobileBottomBar() {
  const { t, openCalendly } = useApp();
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Mobile Quick Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-dark-surface border-t border-dark-outline px-gutter-md py-2.5 flex items-center justify-between gap-gutter-sm"
    >
      <Link
        to="/quiz"
        className={`flex-1 py-2 px-3 rounded-full bg-dark-surface-container border text-center font-label text-label-sm text-dark-on-surface ${
          pathname === '/quiz' ? 'border-cyber-cyan' : 'border-dark-outline'
        }`}
      >
        {t.nav.mobileQuiz}
      </Link>
      <Link
        to="/parents"
        className={`flex-1 py-2 px-3 rounded-full border border-emerald-tier text-center font-label text-label-sm ${
          pathname === '/parents'
            ? 'bg-bamboo-sage text-light-on-primary'
            : 'bg-dark-surface-container text-emerald-tint'
        }`}
      >
        {t.nav.mobileParents}
      </Link>
      <button
        type="button"
        onClick={() => openCalendly({ mode: pathname === '/parents' ? 'parent' : 'default' })}
        className="flex-1 py-2 px-3 rounded-full bg-dark-primary text-center font-label text-label-sm text-dark-on-primary"
      >
        {t.nav.mobileCall}
      </button>
    </nav>
  );
}
