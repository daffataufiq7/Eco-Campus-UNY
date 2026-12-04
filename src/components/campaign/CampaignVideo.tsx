import React, { useState, useRef } from 'react';
import {
  Video,
  Info,
  CheckCircle2,
  Play,
  SkipForward,
  SkipBack,
  RotateCcw,
  Film,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const CampaignVideo: React.FC = () => {
  const videos = siteConfig.assets.campaignVideos;
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoLoadError, setVideoLoadError] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const youtubeUrl = siteConfig.assets.campaignVideoYoutubeUrl;
  const activeVideo = videos[activeIndex] || videos[0];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < videos.length - 1;

  const switchToVideo = (index: number, shouldAutoPlay: boolean = false) => {
    if (index < 0 || index >= videos.length) return;
    setActiveIndex(index);
    setVideoLoadError(false);
    setVideoEnded(false);

    if (shouldAutoPlay) {
      // Wait for React to mount the new <video key={...}> before playing
      window.setTimeout(() => {
        videoRef.current?.play().catch(() => {});
      }, 120);
    }
  };

  const handleReplayCurrent = () => {
    setVideoEnded(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <div
      id="video-kampanye"
      className="bg-white rounded-3xl p-5 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5 scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
            A. Media Video Edukasi ({videos.length} Video Kampanye)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-1">
            EcoCampus: Gerakan Pemilahan Sampah Mahasiswa
          </h2>
          <p className="text-sm text-eco-muted mt-1">
            Tonton rangkaian video kampanye edukasi pemilahan sampah karya Kelompok 3, mulai dari Video 1 lalu lanjutkan ke Video 2.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/30 self-start md:self-center shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic" />
          Karya Kelompok 3 TI UNY
        </span>
      </div>

      {/* Playlist Selector Tabs (Video 1 & Video 2) */}
      <div
        role="tablist"
        aria-label="Daftar Video Edukasi EcoCampus"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {videos.map((vid, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={vid.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => switchToVideo(idx, true)}
              className={`text-left p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                isActive
                  ? 'bg-eco-soft border-eco-forest shadow-sm'
                  : 'bg-eco-warm/70 border-emerald-900/10 hover:border-eco-leaf hover:bg-eco-soft/40'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-eco-forest text-eco-lime'
                      : 'bg-white text-eco-forest border border-emerald-900/15'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-eco-secondary">
                      Video {vid.number} dari {videos.length}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-eco-forest border border-emerald-900/10">
                      {vid.duration}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-eco-forest text-xs sm:text-sm truncate mt-0.5">
                    {vid.title}
                  </h3>
                  <p className="text-[11px] text-eco-muted truncate">
                    {vid.subtitle}
                  </p>
                </div>
              </div>

              {isActive && (
                <span className="px-2.5 py-1 rounded-full bg-eco-forest text-white text-[10px] font-extrabold shrink-0">
                  Aktif
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 16:9 Video Container */}
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-emerald-900/15 shadow-inner">
        {youtubeUrl ? (
          <iframe
            src={youtubeUrl}
            title={activeVideo.title}
            className="w-full h-full"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : !videoLoadError ? (
          <>
            <video
              key={`${activeVideo.id}-${retryKey}`}
              ref={videoRef}
              src={activeVideo.src}
              controls
              playsInline
              preload="metadata"
              poster={siteConfig.assets.videoThumbnail}
              onError={(e) => {
                const errCode = e.currentTarget.error?.code;
                // Abaikan error sementara akibat navigasi/abort (code 1)
                if (errCode !== 1) {
                  setVideoLoadError(true);
                }
              }}
              onLoadedData={() => setVideoLoadError(false)}
              onEnded={() => setVideoEnded(true)}
              onPlay={() => setVideoEnded(false)}
              className="w-full h-full object-contain bg-slate-950"
              aria-label={activeVideo.title}
            >
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>

            {/* End-of-Video Prompt Overlay to Next Video 2 or Replay */}
            {videoEnded && (
              <div className="absolute inset-0 z-10 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl p-5 sm:p-7 max-w-md w-full text-center space-y-4 shadow-2xl border border-emerald-900/15">
                  <div className="w-12 h-12 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center mx-auto">
                    <Film className="w-6 h-6 text-eco-secondary" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                      Video {activeVideo.number} Selesai Ditonton
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-eco-forest mt-1">
                      {hasNext
                        ? 'Lanjutkan ke Video Edukasi 2?'
                        : 'Terima Kasih Telah Menonton!'}
                    </h3>
                    <p className="text-xs text-eco-muted mt-1">
                      {hasNext
                        ? videos[activeIndex + 1].subtitle
                        : 'Anda telah menyelesaikan seluruh rangkaian video kampanye EcoCampus.'}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
                    {hasNext && (
                      <button
                        type="button"
                        onClick={() => switchToVideo(activeIndex + 1, true)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-eco-forest hover:bg-eco-secondary text-white font-extrabold text-xs sm:text-sm transition-colors shadow-sm"
                      >
                        <span>Lanjut ke Video {activeIndex + 2}</span>
                        <SkipForward className="w-4 h-4 text-eco-lime" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleReplayCurrent}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-eco-soft hover:bg-eco-leaf/25 text-eco-forest font-extrabold text-xs sm:text-sm transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Putar Ulang</span>
                    </button>

                    {!hasNext && hasPrev && (
                      <button
                        type="button"
                        onClick={() => switchToVideo(0, true)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-eco-forest hover:bg-eco-secondary text-white font-extrabold text-xs sm:text-sm transition-colors"
                      >
                        <SkipBack className="w-4 h-4" />
                        <span>Tonton Video 1</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Graceful Honest Placeholder if local MP4 fails to load */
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
                Video Tidak Dapat Dimuat
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                Koneksi sempat terganggu saat memuat{' '}
                <code className="bg-white/15 px-1.5 py-0.5 rounded text-eco-lime">
                  {activeVideo.src}
                </code>
                . Silakan muat ulang atau buka video langsung di tab baru.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setVideoLoadError(false);
                    setRetryKey((k) => k + 1);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-eco-lime text-eco-forest font-extrabold text-xs hover:bg-[#72b512] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Coba Muat Ulang</span>
                </button>
                <a
                  href={activeVideo.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-extrabold text-xs transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Buka Video Langsung</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Video Navigation Bar (Prev / Current Title / Next Video 2) */}
      <div className="p-4 rounded-2xl bg-eco-soft/70 border border-eco-leaf/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-eco-secondary">
            Sedang Dipilih • Video {activeVideo.number} dari {videos.length} ({activeVideo.duration})
          </div>
          <div className="font-extrabold text-eco-forest text-sm sm:text-base leading-snug">
            {activeVideo.title}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
          {hasPrev && (
            <button
              type="button"
              onClick={() => switchToVideo(activeIndex - 1, true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-eco-warm text-eco-forest border border-emerald-900/15 font-extrabold text-xs sm:text-sm transition-colors"
            >
              <SkipBack className="w-4 h-4" />
              <span>Sebelumnya: Video {activeIndex}</span>
            </button>
          )}

          {hasNext && (
            <button
              type="button"
              onClick={() => switchToVideo(activeIndex + 1, true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-eco-forest hover:bg-eco-secondary text-white font-extrabold text-xs sm:text-sm shadow-sm transition-colors"
            >
              <span>Next: Video {activeIndex + 2}</span>
              <SkipForward className="w-4 h-4 text-eco-lime" />
            </button>
          )}
        </div>
      </div>

      {/* Accessible Video Description */}
      <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 text-xs sm:text-sm text-eco-text flex items-start gap-3">
        <Info className="w-5 h-5 text-eco-secondary shrink-0 mt-0.5" />
        <div>
          <strong>Deskripsi Video {activeVideo.number}:</strong>{' '}
          {activeVideo.description}
        </div>
      </div>
    </div>
  );
};
