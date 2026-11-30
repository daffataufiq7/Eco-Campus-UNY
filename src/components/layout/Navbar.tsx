import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Leaf,
  Sparkles,
  BarChart3,
  Gamepad2,
  Camera,
  Image as ImageIcon,
  Video,
  QrCode,
} from 'lucide-react';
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
  const [exhibitionModalOpen, setExhibitionModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!exhibitionModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExhibitionModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exhibitionModalOpen]);

  return (
    <>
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

          {/* Exhibition Quick Demo Pill & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExhibitionModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full text-xs font-bold bg-eco-forest text-white hover:bg-eco-secondary transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-eco-forest"
              title="Akses cepat untuk demonstrasi pameran proyek"
            >
              <Sparkles className="w-3.5 h-3.5 text-eco-lime" />
              <span className="hidden sm:inline">Mode Pameran</span>
              <span className="sm:hidden">Demo</span>
            </button>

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

      {/* Exhibition Mode Quick Access Modal (Section 20) */}
      {exhibitionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exhibition-modal-title"
          onClick={() => setExhibitionModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-emerald-900/15 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-eco-soft text-eco-forest border border-eco-leaf/30">
                  <Sparkles className="w-3.5 h-3.5 text-eco-secondary" />
                  Akses Cepat Pameran Proyek UNY 2026
                </span>
                <h2
                  id="exhibition-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-2"
                >
                  Menu Demonstrasi Langsung EcoCampus
                </h2>
                <p className="text-xs sm:text-sm text-eco-muted mt-1">
                  Pintasan cepat bagi dosen pengampu, penguji, dan pengunjung pameran untuk mencoba fitur utama.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitionModalOpen(false)}
                className="p-2 rounded-xl text-slate-500 hover:text-eco-forest hover:bg-slate-100"
                aria-label="Tutup menu pameran"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-5">
              <Link
                to="/game?mode=demo"
                onClick={() => setExhibitionModalOpen(false)}
                className="p-4 rounded-2xl border-2 border-eco-leaf bg-eco-soft/70 hover:bg-eco-soft transition-all flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-eco-forest text-eco-lime flex items-center justify-center shrink-0">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-extrabold text-eco-forest text-sm group-hover:underline">
                    Demo Cepat Game (30 Detik)
                  </div>
                  <p className="text-xs text-eco-muted mt-0.5">
                    Langsung mainkan Catch the Waste durasi 30 detik tanpa perlu membuka kunci level sebelumnya.
                  </p>
                </div>
              </Link>

              <Link
                to="/game/photobooth"
                onClick={() => setExhibitionModalOpen(false)}
                className="p-4 rounded-2xl border-2 border-eco-leaf bg-eco-soft/70 hover:bg-eco-soft transition-all flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-eco-secondary text-eco-lime flex items-center justify-center shrink-0">
                  <Camera className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-extrabold text-eco-forest text-sm group-hover:underline">
                    EcoCampus Photo Booth (3 Pose)
                  </div>
                  <p className="text-xs text-eco-muted mt-0.5">
                    Abadikan momen pengunjung pameran dengan frame photo strip eksklusif FT UNY.
                  </p>
                </div>
              </Link>

              <Link
                to="/data"
                onClick={() => setExhibitionModalOpen(false)}
                className="p-4 rounded-2xl border border-emerald-900/15 bg-white hover:bg-eco-soft/40 transition-all flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-eco-soft text-eco-forest flex items-center justify-center shrink-0">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-extrabold text-eco-forest text-sm group-hover:underline">
                    Dashboard Riset (EcoInsights)
                  </div>
                  <p className="text-xs text-eco-muted mt-0.5">
                    Lihat data survei asli (31 respons terkumpul, 25 di titik proyek, skor pengetahuan 99% vs kebiasaan 44%).
                  </p>
                </div>
              </Link>

              <Link
                to="/kampanye#poster-asli"
                onClick={() => setExhibitionModalOpen(false)}
                className="p-4 rounded-2xl border border-emerald-900/15 bg-white hover:bg-eco-soft/40 transition-all flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-eco-soft text-eco-forest flex items-center justify-center shrink-0">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-extrabold text-eco-forest text-sm group-hover:underline">
                    Poster Kampanye EcoCampus
                  </div>
                  <p className="text-xs text-eco-muted mt-0.5">
                    Tampilkan poster kampanye beresolusi penuh dengan fitur perbesar (lightbox) dan unduh.
                  </p>
                </div>
              </Link>

              <Link
                to="/kampanye#video-kampanye"
                onClick={() => setExhibitionModalOpen(false)}
                className="p-4 rounded-2xl border border-emerald-900/15 bg-white hover:bg-eco-soft/40 transition-all flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-eco-soft text-eco-forest flex items-center justify-center shrink-0">
                  <Video className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-extrabold text-eco-forest text-sm group-hover:underline">
                    Video Kampanye & Dokumentasi
                  </div>
                  <p className="text-xs text-eco-muted mt-0.5">
                    Tonton video edukasi serta lihat dokumentasi pemasangan pada 3 papan informasi kampus.
                  </p>
                </div>
              </Link>
            </div>

            {/* Honest Offline & QR Code Deployment Guide */}
            <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-2">
              <div className="flex items-center gap-2 font-bold text-eco-forest">
                <QrCode className="w-4 h-4" />
                <span>Kesiapan Pameran Lokal & Panduan QR Code Deployment</span>
              </div>
              <p>
                • <strong>Aset Lokal Terbundel:</strong> Seluruh ilustrasi SVG, sprite game, data survei JSON/TS, dan aset lokal berjalan langsung dari bundel aplikasi tanpa ketergantungan API eksternal (tautan Google Forms tetap memerlukan koneksi internet).
              </p>
              <p>
                • <strong>Pembuatan QR Code Pameran:</strong> Demi menjaga integritas akademik, kami tidak menampilkan QR code ke URL fiktif. Setelah website di-deploy ke Vercel/Netlify (mis. melalui <code>npm run build</code>), salin URL publik resmi Anda ke generator QR standar atau isi <code>siteConfig.deployment.productionUrl</code>.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
