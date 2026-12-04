import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileBottomBar from './MobileBottomBar';
import CalendlyModal from './CalendlyModal';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const isDarkPage = pathname === '/quiz';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div
      className={`min-h-screen flex flex-col font-body antialiased pb-20 md:pb-0 ${
        isDarkPage
          ? 'bg-dark-surface text-dark-on-surface'
          : 'bg-light-surface text-light-on-surface'
      }`}
    >
      <Navbar />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer />
      <MobileBottomBar />
      <CalendlyModal />
    </div>
  );
}
