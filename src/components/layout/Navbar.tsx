import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Edukasi', path: '/edukasi' },
  { label: 'Data', path: '/data' },
  { label: 'Game', path: '/game' },
  { label: 'Kampanye', path: '/kampanye' },
  { label: 'Tentang', path: '/tentang' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-eco-forest rounded-xl"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-eco-forest flex items-center justify-center shadow-sm group-hover:bg-eco-secondary transition-colors">
            <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-eco-lime" />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-extrabold text-eco-forest tracking-tight block leading-none">
              {siteConfig.projectName}
            </span>
            <span className="text-[11px] font-semibold text-eco-secondary tracking-wide hidden sm:block mt-0.5">
              {siteConfig.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2"
          aria-label="Navigasi Utama"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `px-3.5 lg:px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-eco-soft text-eco-forest border border-eco-leaf/40 shadow-sm'
                    : 'text-eco-text/80 hover:text-eco-forest hover:bg-eco-soft/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2.5 rounded-xl text-eco-forest hover:bg-eco-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-eco-forest"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Navigasi Seluler"
          className="md:hidden bg-white border-b border-emerald-900/10 px-4 pt-2 pb-5 space-y-1.5 shadow-lg"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-eco-soft text-eco-forest border border-eco-leaf/30'
                    : 'text-eco-text hover:bg-eco-soft/60'
                }`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};
