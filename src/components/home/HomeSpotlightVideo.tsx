import React, { useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  Film,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { Button } from '../common/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const HomeSpotlightVideo: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [isMuted, setIsMuted] = useState(true);
  const [showNativeControls, setShowNativeControls] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isMuted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleFullscreen = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setShowNativeControls(true);
    if (vid.requestFullscreen) {
      vid.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      aria-label="Sorotan Video Kampanye EcoCampus"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24"
    >
      <div className="bg-gradient-to-br from-eco-forest via-[#1b5e34] to-eco-secondary rounded-[32px] p-6 sm:p-10 lg:p-12 text-white shadow-xl border border-emerald-950/20 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-eco-lime/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-emerald-300/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          {/* LEFT: Sleek Vertical 9:16 EcoCampus Reel Showcase (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[270px] sm:max-w-[300px] rounded-[28px] p-2.5 bg-white/12 backdrop-blur-md border border-white/25 shadow-2xl">
              {/* Top Pill inside phone-like bezel */}
              <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-[10px] font-extrabold text-white">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPlaying ? 'bg-eco-lime animate-pulse' : 'bg-amber-400'
                    }`}
                  />
                  EcoCampus Reel • 00:19
                </span>
              </div>

              {/* 9:16 Vertical Video Container */}
              <div className="relative w-full aspect-[9/16] rounded-[20px] overflow-hidden bg-slate-950 shadow-inner">
                <video
                  ref={videoRef}
                  src={siteConfig.assets.homeSpotlightVideo}
                  autoPlay={!prefersReducedMotion}
                  loop
                  muted={isMuted}
                  playsInline
                  controls={showNativeControls}
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={() => {
                    if (!showNativeControls) togglePlay();
                  }}
                  className="w-full h-full object-cover cursor-pointer"
                  aria-label="Video Sorotan Singkat EcoCampus (19 detik)"
                />

                {/* Bottom Floating Controls (when native controls hidden) */}
                {!showNativeControls && (
                  <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/65 hover:bg-black/85 backdrop-blur-md text-white text-xs font-extrabold transition-colors"
                      aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-eco-lime" />
                          <span>Jeda</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-eco-lime fill-current" />
                          <span>Putar</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={toggleMute}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl backdrop-blur-md text-xs font-extrabold transition-colors ${
                          isMuted
                            ? 'bg-eco-lime text-eco-forest hover:bg-[#72b512]'
                            : 'bg-black/65 text-white hover:bg-black/85'
                        }`}
                        aria-label={
                          isMuted ? 'Nyalakan suara video' : 'Bisukan suara video'
                        }
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5" />
                            <span>Suara</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-eco-lime" />
                            <span>Aktif</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleFullscreen}
                        className="p-2 rounded-xl bg-black/65 hover:bg-black/85 backdrop-blur-md text-white transition-colors"
                        aria-label="Layar penuh"
                        title="Tampilkan kontrol & layar penuh"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Campaign Highlight Story (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white/15 text-eco-lime border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                ECO REEL • SOROTAN KAMPANYE KAMPUS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              Aksi Nyata Mahasiswa dalam{' '}
              <span className="text-eco-lime">19 Detik</span> untuk Kampus Bersih.
            </h2>

            <p className="text-sm sm:text-base text-emerald-100/95 leading-relaxed max-w-2xl">
              Perubahan besar dimulai dari kebiasaan sederhana setiap hari. Melalui gerakan <strong>EcoCampus</strong>, mahasiswa Teknologi Informasi FT UNY mengajak seluruh civitas akademika untuk berhenti mencampur sampah dan mulai memilahnya dengan benar.
            </p>

            {/* 3 Quick Highlight Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                {
                  title: 'Kenali Jenisnya',
                  desc: 'Bedakan sampah organik, daur ulang, khusus, dan residu.',
                },
                {
                  title: 'Pilah Sebelum Buang',
                  desc: 'Jaga material bersih agar tidak tercemar sisa makanan.',
                },
                {
                  title: 'Sebarkan Kebiasaan',
                  desc: 'Mulai dari diri sendiri dan ajak rekan satu kampus.',
                },
              ].map((pt) => (
                <div
                  key={pt.title}
                  className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm space-y-1.5"
                >
                  <div className="flex items-center gap-1.5 font-extrabold text-sm text-eco-lime">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{pt.title}</span>
                  </div>
                  <p className="text-xs text-emerald-100/90 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Button
                to="/kampanye#video-kampanye"
                variant="lime"
                size="lg"
                className="w-full sm:w-auto"
                icon={<Film className="w-5 h-5" />}
                iconPosition="left"
              >
                Tonton Video Lengkap (Bagian 1 &amp; 2)
              </Button>
              <Button
                to="/game/photobooth"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !bg-white/10 !text-white !border-white/30 hover:!bg-white/20"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Coba EcoCampus Photo Booth
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
