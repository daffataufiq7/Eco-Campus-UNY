import React, { useState } from 'react';
import { Maximize2, Download, Share2, Check } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { ImageLightbox } from '../common/ImageLightbox';

export const PosterViewer: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const posterUrl = siteConfig.assets.posterImage;

  const handleSharePoster = async () => {
    const shareUrl = `${window.location.origin}/kampanye#poster-asli`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Poster Kampanye EcoCampus — Pilah Sampahmu, Jagalah Lingkungan Kampusmu',
          text: 'Lihat poster edukasi pemilahan sampah karya Kelompok 3 Teknologi Informasi UNY.',
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Ignore
    }
  };

  return (
    <div
      id="poster-asli"
      className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Poster Preview Image (5 cols) */}
        <div className="lg:col-span-5">
          <div className="relative group rounded-2xl overflow-hidden border-2 border-emerald-900/15 bg-eco-soft p-3 shadow-sm">
            <img
              src={posterUrl}
              alt="Poster Kampanye EcoCampus: Pilah Sampahmu, Jagalah Lingkungan Kampusmu"
              className="w-full h-auto max-h-[460px] object-contain mx-auto rounded-xl cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="mt-3 w-full py-2.5 px-4 rounded-xl bg-eco-forest/90 hover:bg-eco-forest text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Perbesar Resolusi Penuh (Lightbox)</span>
            </button>
          </div>
        </div>

        {/* Poster Details & Actions (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              B. Poster Kampanye Cetak
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-1">
              Pilah Sampahmu, Jagalah Lingkungan Kampusmu.
            </h2>
            <p className="text-sm sm:text-base text-eco-muted mt-2 leading-relaxed">
              Poster edukasi ini merupakan media kampanye utama yang dirancang, dicetak, dan dipasang oleh Kelompok 3 pada tiga papan informasi di lingkungan kampus untuk memudahkan mahasiswa mengenali kategori sampah.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-eco-soft/70 border border-eco-leaf/30 text-xs sm:text-sm text-eco-forest space-y-1.5">
            <div className="font-extrabold">Catatan Integritas Media &amp; Perluasan Edukasi:</div>
            <p className="leading-relaxed">
              Poster cetak menampilkan tiga kategori utama pemilahan: <strong>Sampah Alami</strong>, <strong>Sampah Daur Ulang</strong>, dan <strong>Sampah Khusus</strong>. Pada halaman <a href="/edukasi" className="underline font-bold">Edukasi (EcoLearn)</a> di website ini, kami menambahkan kategori keempat (<strong>Sampah Residu</strong>) beserta klarifikasi teknis mengenai kemasan multilapis dan penanganan aman pecahan kaca/masker harian.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-eco-forest text-white hover:bg-eco-secondary font-extrabold text-xs sm:text-sm transition-colors shadow-sm"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Lihat Layar Penuh</span>
            </button>

            <a
              href={posterUrl}
              download="Poster-Kampanye-EcoCampus-UNY.jpg"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-eco-soft text-eco-forest hover:bg-eco-leaf/25 border border-eco-leaf/40 font-extrabold text-xs sm:text-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Poster</span>
            </a>

            <button
              type="button"
              onClick={handleSharePoster}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white text-eco-text hover:bg-slate-50 border border-slate-200 font-bold text-xs sm:text-sm transition-colors"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-eco-organic" />
                  <span>Tautan Tersalin!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>Bagikan Tautan</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageUrl={posterUrl}
        title="Poster Kampanye EcoCampus — Pilah Sampahmu, Jagalah Lingkungan Kampusmu."
        caption="Karya Kelompok 3 Teknologi Informasi FT UNY (2026)"
        downloadFilename="Poster-Kampanye-EcoCampus-UNY.jpg"
      />
    </div>
  );
};
