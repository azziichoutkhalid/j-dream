import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations } from '../data/translations';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem('jdream_lang');
      return saved === 'fr' ? 'fr' : 'en';
    } catch {
      return 'en';
    }
  });

  const [calendlyState, setCalendlyState] = useState({
    open: false,
    mode: 'default', // 'default' | 'parent' | 'package' | 'quiz'
    contextLabel: '',
  });

  const [quizPresetRegion, setQuizPresetRegion] = useState(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('jdream_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next === 'fr' ? 'fr' : 'en');
  }, []);

  const openCalendly = useCallback((options = {}) => {
    setCalendlyState({
      open: true,
      mode: options.mode || 'default',
      contextLabel: options.contextLabel || '',
    });
  }, []);

  const closeCalendly = useCallback(() => {
    setCalendlyState((prev) => ({ ...prev, open: false }));
  }, []);

  const t = translations[lang];

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        calendlyState,
        openCalendly,
        closeCalendly,
        quizPresetRegion,
        setQuizPresetRegion,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
