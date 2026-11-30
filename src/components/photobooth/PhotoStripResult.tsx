import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  Share2,
  Camera,
  Copy,
  Check,
  Sparkles,
  ShieldCheck,
  Maximize2,
  Gamepad2,
  RotateCcw,
} from 'lucide-react';
import { downloadPhotoStrip } from '../../utils/photoExport';
import {
  sharePhotoStripNative,
  PHOTOBOOTH_SHARE_CAPTION,
  PHOTOBOOTH_WEBSITE_URL,
} from '../../utils/photoSharing';
import { ImageLightbox } from '../common/ImageLightbox';

interface PhotoStripResultProps {
  composedCanvas: HTMLCanvasElement | null;
  composedPreviewUrl: string | null;
  onTakePhotosAgain: () => void;
  onStartNewVisitorSession: () => void;
}

export const PhotoStripResult: React.FC<PhotoStripResultProps> = ({
  composedCanvas,
  composedPreviewUrl,
  onTakePhotosAgain,
  onStartNewVisitorSession,
}) => {
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [confirmNewSession, setConfirmNewSession] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleDownload = async (format: 'png' | 'jpg') => {
    if (!composedCanvas) return;
    setDownloadStatus(`Mengunduh berkas ${format.toUpperCase()}...`);
    const res = await downloadPhotoStrip(composedCanvas, format);
    if (res.success) {
      setDownloadStatus(`Berhasil diunduh: ${res.filename}`);
    } else if (res.fallbackDataUrl) {
      setLightboxOpen(true);
      setDownloadStatus(
        'Tekan lama atau klik kanan pada pratinjau gambar untuk menyimpan foto.'
      );
    } else {
      setDownloadStatus('Gagal mengunduh gambar. Silakan coba lagi.');
    }
  };

  const handleShare = async () => {
    if (!composedCanvas) return;
    const res = await sharePhotoStripNative(composedCanvas);
    if (!res.shared && res.reason !== 'cancelled') {
      // Fallback: copy caption & prompt download
      handleCopyCaption();
      setDownloadStatus(
        'Browser ini tidak mendukung berbagi file langsung. Caption telah disalin—silakan klik Unduh Foto lalu bagikan ke media sosial Anda.'
      );
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(PHOTOBOOTH_SHARE_CAPTION);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2500);
    } catch {
      // Ignore
    }
  };

  const handleCopyWebsiteLink = async () => {
    try {
      await navigator.clipboard.writeText(PHOTOBOOTH_WEBSITE_URL);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Completion Banner */}
      <div className="bg-gradient-to-br from-eco-forest via-[#1b5e34] to-eco-secondary rounded-3xl p-6 sm:p-10 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-white/15 text-eco-lime border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              EcoCampus Photo Booth • Selesai
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Momen Hijau Berhasil Diabadikan!
            </h1>
            <p className="text-sm sm:text-base text-emerald-100">
              Terima kasih telah menjadi bagian dari gerakan EcoCampus.
            </p>
          </div>

          {/* Exhibition Quick Reset for Next Visitor */}
          <div className="shrink-0">
            {!confirmNewSession ? (
              <button
                type="button"
                onClick={() => setConfirmNewSession(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-extrabold text-xs sm:text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4 text-eco-lime" />
                <span>Mulai Sesi Baru (Pengunjung Berikutnya)</span>
              </button>
            ) : (
              <div className="p-3 rounded-2xl bg-black/35 border border-white/20 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-emerald-100">
                  Bersihkan foto sesi ini untuk pengunjung berikutnya?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmNewSession(false);
                    onStartNewVisitorSession();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-eco-lime text-eco-forest text-xs font-extrabold"
                >
                  Ya, Mulai Sesi Baru
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmNewSession(false)}
                  className="px-3 py-1.5 rounded-xl bg-white/15 text-white text-xs font-bold"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Result Grid: Left Composed Photo Strip (5 cols), Right Actions & Share (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Composed Photo Strip Preview */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border-2 border-emerald-900/15 shadow-eco-card flex flex-col items-center space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
            Hasil Akhir Photo Strip EcoCampus
          </div>

          {composedPreviewUrl ? (
            <div className="relative group max-w-[240px] sm:max-w-[260px] w-full">
              <img
                src={composedPreviewUrl}
                alt="Hasil Akhir EcoCampus Photo Strip"
                className="w-full h-auto rounded-2xl shadow-lg border border-emerald-900/15 cursor-zoom-in"
                onClick={() => setLightboxOpen(true)}
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="mt-3 w-full py-2.5 px-4 rounded-xl bg-eco-soft hover:bg-eco-leaf/25 text-eco-forest font-extrabold text-xs flex items-center justify-center gap-1.5 border border-eco-leaf/30 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Perbesar Pratinjau Penuh</span>
              </button>
            </div>
          ) : (
            <div className="p-10 text-center text-sm text-eco-muted">
              Pratinjau photo strip belum tersedia.
            </div>
          )}
        </div>

        {/* Right: Download, Share, Caption & Navigation Actions */}
        <div className="lg:col-span-7 space-y-6">
          {/* Primary Download & Share Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/15 shadow-eco-card space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
                Simpan &amp; Sebarkan Semangat Kampus Hijau
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-1">
                Unduh dan Bagikan Photo Strip Kamu
              </h2>
              <p className="text-xs sm:text-sm text-eco-muted mt-1">
                Unduh hasil foto beresolusi tinggi dalam format PNG atau JPEG, lalu bagikan bersama pesan kampanye EcoCampus.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleDownload('png')}
                className="py-4 px-5 rounded-2xl bg-eco-forest hover:bg-eco-secondary text-white font-extrabold text-sm sm:text-base shadow-md transition-all flex items-center justify-center gap-2.5 active:scale-95"
              >
                <Download className="w-5 h-5 text-eco-lime" />
                <span>Unduh Foto (PNG HD)</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="py-4 px-5 rounded-2xl bg-eco-lime hover:bg-[#72b512] text-eco-forest font-extrabold text-sm sm:text-base shadow-md transition-all flex items-center justify-center gap-2.5 active:scale-95"
              >
                <Share2 className="w-5 h-5" />
                <span>Bagikan Foto</span>
              </button>
            </div>

            {/* Optional Secondary Format & Status */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleDownload('jpg')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-eco-forest hover:text-eco-secondary underline"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Format Alternatif (JPEG)</span>
              </button>

              {downloadStatus && (
                <span className="text-xs font-bold text-eco-secondary bg-eco-soft px-3 py-1 rounded-lg border border-eco-leaf/30">
                  {downloadStatus}
                </span>
              )}
            </div>

            {/* Share Caption Box with Fallback Copy Buttons */}
            <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-eco-forest">
                  Caption Kampanye EcoCampus:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyCaption}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-eco-soft text-eco-forest border border-emerald-900/15 text-[11px] font-extrabold transition-colors"
                  >
                    {copiedCaption ? (
                      <>
                        <Check className="w-3 h-3 text-eco-organic" />
                        <span>Caption Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin Caption</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyWebsiteLink}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-eco-soft text-eco-forest border border-emerald-900/15 text-[11px] font-extrabold transition-colors"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="w-3 h-3 text-eco-organic" />
                        <span>Link Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin Link Web</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <pre className="text-xs text-eco-text font-sans whitespace-pre-wrap bg-white p-3 rounded-xl border border-slate-100 leading-relaxed">
                {PHOTOBOOTH_SHARE_CAPTION}
              </pre>
            </div>

            {/* Secondary Navigation Buttons */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={onTakePhotosAgain}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-eco-soft hover:bg-eco-leaf/25 text-eco-forest border border-eco-leaf/40 font-extrabold text-xs sm:text-sm transition-colors"
              >
                <Camera className="w-4 h-4" />
                <span>Ambil Foto Lagi</span>
              </button>

              <Link
                to="/game"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-eco-text border border-slate-200 font-extrabold text-xs sm:text-sm transition-colors"
              >
                <Gamepad2 className="w-4 h-4 text-eco-secondary" />
                <span>Kembali ke Game</span>
              </Link>
            </div>
          </div>

          {/* Local Privacy Reminder */}
          <div className="p-4 rounded-2xl bg-eco-soft/80 border border-eco-leaf/30 flex items-start gap-3 text-xs text-eco-forest">
            <ShieldCheck className="w-5 h-5 text-eco-secondary shrink-0 mt-0.5" />
            <div>
              <strong>Privasi Terjaga:</strong> Foto Anda diproses langsung pada perangkat ini dan tidak dikirim atau disimpan ke server EcoCampus. Saat Anda menekan <em>Mulai Sesi Baru</em> atau keluar dari halaman ini, foto sesi akan langsung dihapus dari memori browser.
            </div>
          </div>
        </div>
      </div>

      {composedPreviewUrl && (
        <ImageLightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          imageUrl={composedPreviewUrl}
          title="EcoCampus Photo Booth — Photo Strip"
          caption="Karya Kampanye EcoCampus Kelompok 3 TI FT UNY"
          downloadFilename="EcoCampus-PhotoBooth.png"
        />
      )}
    </div>
  );
};
