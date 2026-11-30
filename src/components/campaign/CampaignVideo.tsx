import React, { useState } from 'react';
import { Video, Info, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const CampaignVideo: React.FC = () => {
  const [videoLoadError, setVideoLoadError] = useState(false);

  const youtubeUrl = siteConfig.assets.campaignVideoYoutubeUrl;
  const localVideoPath = siteConfig.assets.campaignVideoLocal;

  return (
    <div
      id="video-kampanye"
      className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
            A. Media Video Edukasi
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-1">
            EcoCampus: Gerakan Pemilahan Sampah Mahasiswa
          </h2>
          <p className="text-sm text-eco-muted mt-1">
            Video kampanye yang mengajak mahasiswa membuang sampah pada tempatnya dan memilah sampah sesuai kategori yang tersedia.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/30 self-start md:self-center shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
          Karya Kelompok 3 TI UNY
        </span>
      </div>

      {/* 16:9 Video Container */}
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-eco-forest border border-emerald-900/15 shadow-inner">
        {youtubeUrl ? (
          <iframe
            src={youtubeUrl}
            title="EcoCampus: Gerakan Pemilahan Sampah Mahasiswa"
            className="w-full h-full"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : !videoLoadError ? (
          <video
            controls
            preload="metadata"
            poster={siteConfig.assets.videoThumbnail}
            onError={() => setVideoLoadError(true)}
            className="w-full h-full object-cover"
            aria-label="Video kampanye EcoCampus: Gerakan Pemilahan Sampah Mahasiswa"
          >
            <source src={localVideoPath} type="video/mp4" />
            Browser Anda tidak mendukung pemutar video HTML5.
          </video>
        ) : (
          /* Graceful Honest Placeholder if local MP4 has not been copied into public/assets/campaign/ yet */
          <div className="w-full h-full relative flex flex-col items-center justify-center p-6 text-center text-white">
            <img
              src={siteConfig.assets.videoThumbnail}
              alt="Thumbnail Video Kampanye EcoCampus"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 max-w-lg bg-black/65 backdrop-blur-md p-6 rounded-3xl border border-white/20 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-eco-lime text-eco-forest flex items-center justify-center mx-auto">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold">
                Pemutar Video Kampanye Siap Digunakan
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                File video lokal belum ditempatkan di folder aset. Untuk menampilkan video asli kelompok, salin file MP4 ke{' '}
                <code className="bg-white/15 px-1.5 py-0.5 rounded text-eco-lime">
                  public/assets/campaign/video-kampanye.mp4
                </code>{' '}
                atau isi URL embed YouTube pada{' '}
                <code className="bg-white/15 px-1.5 py-0.5 rounded text-eco-lime">
                  src/config/siteConfig.ts
                </code>.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Accessible Video Description */}
      <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 text-xs sm:text-sm text-eco-text flex items-start gap-3">
        <Info className="w-5 h-5 text-eco-secondary shrink-0 mt-0.5" />
        <div>
          <strong>Deskripsi Aksesibilitas Video:</strong> Video singkat ini menampilkan situasi tempat sampah di lingkungan kampus, pesan ajakan untuk mengenali jenis sampah (Alami/Organik, Daur Ulang, dan Sampah Khusus), serta langkah sederhana membuang sampah sesuai label demi mendukung kebersihan kampus UNY.
        </div>
      </div>
    </div>
  );
};
