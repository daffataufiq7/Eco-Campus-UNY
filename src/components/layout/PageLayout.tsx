import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { EcoInteractiveBackground } from './EcoInteractiveBackground';
import { usePageTitle } from '../../utils/accessibility';

interface PageLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children, pageTitle }) => {
  const { pathname, hash } = useLocation();
  usePageTitle(pageTitle);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-eco-canvas text-eco-text relative overflow-x-hidden">
      <EcoInteractiveBackground />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-eco-forest focus:text-white focus:font-bold"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content" className="flex-1 relative z-10">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};
