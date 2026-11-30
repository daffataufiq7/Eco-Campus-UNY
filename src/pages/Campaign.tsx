import React, { useState } from 'react';
import {
  Newspaper,
  Share2,
  Download,
  Copy,
  Check,
  FileEdit,
} from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { CampaignVideo } from '../components/campaign/CampaignVideo';
import { PosterViewer } from '../components/campaign/PosterViewer';
import { DocumentationGallery } from '../components/campaign/DocumentationGallery';
import { ProjectTimeline } from '../components/campaign/ProjectTimeline';
import { DRAFT_NEWS_ARTICLE } from '../data/campaignActivities';
import { siteConfig } from '../config/siteConfig';

export const Campaign: React.FC = () => {
  const [copiedPageUrl, setCopiedPageUrl] = useState(false);

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedPageUrl(true);
      setTimeout(() => setCopiedPageUrl(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleNativeShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Aksi Nyata EcoCampus — Gerakan Pemilahan Sampah Mahasiswa UNY',
          text: 'Lihat kampanye poster, video edukasi, dan dokumentasi kegiatan EcoCampus Kelompok 3 TI UNY.',
          url,
        });
        return;
      } catch {
        // Fallback to copy link
      }
    }
    handleCopyLink();
  };

  return (
    <PageLayout pageTitle="Kampanye & Aksi Nyata (EcoCampaign)">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-eco-soft to-eco-warm pt-10 pb-12 border-b border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white text-eco-forest border border-eco-leaf/30 shadow-sm">
              EcoCampaign • Kampanye Fisik &amp; Digital
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-eco-forest tracking-tight mt-3">
              Aksi Nyata EcoCampus
            </h1>
            <p className="text-base sm:text-lg text-eco-muted mt-3 leading-relaxed">
              Langkah kecil mahasiswa untuk lingkungan kampus yang lebih bersih dan berkelanjutan.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* A. CAMPAIGN VIDEO */}
        <section aria-label="Video Kampanye">
          <CampaignVideo />
        </section>

        {/* B. ORIGINAL CAMPAIGN POSTER */}
        <section aria-label="Poster Kampanye Asli">
          <PosterViewer />
        </section>

        {/* C. IMPLEMENTATION DOCUMENTATION */}
        <section aria-label="Dokumentasi Pemasangan Poster">
          <DocumentationGallery />
        </section>

        {/* D. PROJECT TIMELINE */}
        <section aria-label="Linimasa Proyek">
          <ProjectTimeline />
        </section>

        {/* E. NEWS AND PUBLICATION (DRAFT BERITA PROYEK) */}
        <section
          aria-label="Draft Berita Proyek"
          className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-eco-card"
        >
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-eco-secondary" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                  E. Berita &amp; Publikasi Kegiatan
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300">
                <FileEdit className="w-3.5 h-3.5" />
                {DRAFT_NEWS_ARTICLE.statusBadge}
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest leading-snug">
                {DRAFT_NEWS_ARTICLE.title}
              </h2>
              <div className="text-xs font-bold text-eco-muted flex flex-wrap items-center gap-3">
                <span>{DRAFT_NEWS_ARTICLE.dateline}</span>
                <span>•</span>
                <span>Oleh: {DRAFT_NEWS_ARTICLE.author}</span>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-eco-text/90 leading-relaxed bg-eco-warm p-6 sm:p-8 rounded-2xl border border-emerald-900/10">
              {DRAFT_NEWS_ARTICLE.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <p className="text-xs text-eco-muted italic">
              * {DRAFT_NEWS_ARTICLE.statusExplanation}
            </p>
          </div>
        </section>

        {/* F. SHARE CAMPAIGN */}
        <section
          aria-label="Bagikan Kampanye"
          className="bg-eco-forest text-white rounded-3xl p-6 sm:p-10 shadow-xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-eco-lime">
                F. Sebarkan Kesadaran Lingkungan
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Dukung Gerakan Pemilahan Sampah di Kampus
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                Bagikan halaman kampanye ini kepada rekan mahasiswa atau unduh poster edukasi EcoCampus untuk disebarkan di grup kelas dan organisasi.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-eco-lime text-eco-forest hover:bg-[#72b512] font-extrabold text-xs sm:text-sm transition-colors shadow-sm"
              >
                {copiedPageUrl ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Tautan Halaman Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Tautan Halaman</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-extrabold text-xs sm:text-sm transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Bagikan Kampanye</span>
              </button>

              <a
                href={siteConfig.assets.posterImage}
                download="Poster-Kampanye-EcoCampus-UNY.jpg"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white text-eco-forest hover:bg-eco-soft font-extrabold text-xs sm:text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Poster Asli</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};
