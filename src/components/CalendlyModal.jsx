import React from 'react';
import { PopupModal } from 'react-calendly';
import { useApp } from '../context/AppContext';
import { CALENDLY_URL } from '../data/translations';

export default function CalendlyModal() {
  const { calendlyState, closeCalendly, lang } = useApp();
  const rootEl = typeof document !== 'undefined' ? document.getElementById('root') : null;

  if (!rootEl) return null;

  return (
    <PopupModal
      url={CALENDLY_URL}
      open={calendlyState.open}
      onModalClose={closeCalendly}
      rootElement={rootEl}
      utm={{
        utmSource: 'j-dream-web',
        utmMedium: 'popup-modal',
        utmCampaign: calendlyState.mode || 'default',
        utmContent: calendlyState.contextLabel || lang,
      }}
    />
  );
}
