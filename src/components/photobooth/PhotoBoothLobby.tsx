import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  Sparkles,
  ShieldCheck,
  ArrowLeft,
  Upload,
  Smile,
  Clock,
  Download,
} from 'lucide-react';
import { PhotoFrameConfig } from '../../data/photoFrames';
import { FrameSelector } from './FrameSelector';

interface PhotoBoothLobbyProps {
  frame: PhotoFrameConfig;
  onSelectFrame: (frame: PhotoFrameConfig) => void;
  onStartCamera: () => void;
  onUploadFallback: (files: FileList) => void;
}

export const PhotoBoothLobby: React.FC<PhotoBoothLobbyProps> = ({
  frame,
  onSelectFrame,
  onStartCamera,
  onUploadFallback,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const steps = [
    {
      num: '1',
      title: 'Siapkan pose terbaikmu.',
      desc: 'Ajak teman-temanmu di depan kamera dan pilih filter warna favorit.',
      icon: <Smile className="w-5 h-5" />,
    },
    {
      num: '2',
      title: 'Ambil tiga foto secara otomatis.',
      desc: 'Sistem hitung mundur otomatis akan memotret 3 pose berurutan.',
      icon: <Clock className="w-5 h-5" />,
    },
    {
      num: '3',
      title: 'Unduh dan bagikan hasilnya.',
      desc: 'Simpan photo strip eksklusif EcoCampus FT UNY ke perangkatmu.',
      icon: <Download className="w-5 h-5" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Back Navigation */}
      <div>
        <Link
          to="/game"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-eco-forest hover:text-eco-secondary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke EcoCampus Interactive Zone</span>
        </Link>
      </div>

      {/* Main Lobby Card */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-emerald-900/15 shadow-eco-card">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/40">
                <Sparkles className="w-3.5 h-3.5 text-eco-secondary" />
                Capture Your Green Moments • FT UNY
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-eco-forest tracking-tight leading-tight">
                EcoCampus Photo Booth
              </h1>
              <p className="text-lg sm:text-xl font-bold text-eco-secondary mt-1.5">
                Abadikan Momen Hijau Bersama Temanmu.
              </p>
            </div>

            <p className="text-sm sm:text-base text-eco-text/90 leading-relaxed">
              Abadikan momen serumu bersama teman menggunakan frame eksklusif EcoCampus. Ambil tiga foto, pilih filter favoritmu, dan bagikan semangat peduli lingkungan kepada orang-orang di sekitarmu.
            </p>

            {/* 3-Step Instructions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              {steps.map((s) => (
                <div
                  key={s.num}
                  className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-xl bg-eco-forest text-eco-lime font-extrabold text-xs flex items-center justify-center">
                      0{s.num}
                    </span>
                    <div className="text-eco-secondary">{s.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-eco-forest text-xs sm:text-sm leading-snug">
                      {s.title}
                    </h3>
                    <p className="text-[11px] text-eco-muted mt-1 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Template Frame Selector in Lobby */}
            <div className="p-4 rounded-2xl bg-eco-warm/90 border border-emerald-900/10">
              <FrameSelector
                selectedFrameId={frame.id}
                onSelectFrame={onSelectFrame}
              />
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartCamera}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-eco-forest text-white hover:bg-eco-secondary font-extrabold text-base shadow-md transition-all active:scale-95"
              >
                <Camera className="w-5 h-5 text-eco-lime" />
                <span>Mulai Photo Booth</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-eco-soft text-eco-forest hover:bg-eco-leaf/25 border border-eco-leaf/40 font-extrabold text-sm transition-all"
              >
                <Upload className="w-4 h-4" />
                <span>Unggah 3 Foto dari Perangkat</span>
              </button>

              <Link
                to="/game"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-white text-eco-text hover:bg-slate-50 border border-slate-200 font-bold text-sm transition-all"
              >
                <span>Kembali ke Game</span>
              </Link>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    onUploadFallback(e.target.files);
                    e.target.value = '';
                  }
                }}
              />
            </div>

            {/* Privacy Notice */}
            <div className="p-4 rounded-2xl bg-eco-soft/80 border border-eco-leaf/30 flex items-start gap-3 text-xs sm:text-sm text-eco-forest">
              <ShieldCheck className="w-5 h-5 text-eco-secondary shrink-0 mt-0.5" />
              <div>
                <strong>Jaminan Privasi Lokal:</strong> Foto Anda diproses langsung pada perangkat ini dan tidak dikirim atau disimpan ke server EcoCampus.
              </div>
            </div>
          </div>

          {/* Right Frame Preview (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="bg-gradient-to-b from-eco-soft via-white to-eco-soft p-5 sm:p-6 rounded-3xl border-2 border-eco-leaf/30 shadow-eco-card max-w-xs w-full text-center space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                Pratinjau Frame Eksklusif
              </div>

              {/* Empty Frame Sample Preview */}
              <div
                className="relative mx-auto w-44 sm:w-52 rounded-2xl overflow-hidden shadow-md border border-emerald-900/15 bg-eco-warm"
                style={{
                  aspectRatio: `${frame.width} / ${frame.height}`,
                }}
              >
                {/* Empty Slot Placeholders Behind Frame */}
                {frame.slots.map((slot, idx) => (
                  <div
                    key={idx}
                    className="absolute bg-emerald-50/90 flex flex-col items-center justify-center text-eco-forest/60 border border-dashed border-eco-leaf/40"
                    style={{
                      left: `${(slot.x / frame.width) * 100}%`,
                      top: `${(slot.y / frame.height) * 100}%`,
                      width: `${(slot.width / frame.width) * 100}%`,
                      height: `${(slot.height / frame.height) * 100}%`,
                      borderRadius: '10px',
                    }}
                  >
                    <Camera className="w-5 h-5 mb-0.5 opacity-60" />
                    <span className="text-[10px] font-extrabold">
                      Pose #{idx + 1}
                    </span>
                  </div>
                ))}

                <img
                  src={frame.image}
                  alt="Frame EcoCampus Photo Strip"
                  className="relative z-10 w-full h-full object-contain pointer-events-none"
                />
              </div>

              <p className="text-[11px] font-semibold text-eco-muted">
                3 Slot Foto Vertikal • Gedung FT UNY &amp; 4 Tempat Sampah Terpilah
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
