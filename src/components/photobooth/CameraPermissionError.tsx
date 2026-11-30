import React, { useRef } from 'react';
import { CameraOff, RefreshCw, Upload, ArrowLeft } from 'lucide-react';
import { CameraErrorInfo } from '../../hooks/useCamera';

interface CameraPermissionErrorProps {
  error: CameraErrorInfo | null;
  customMessage?: string | null;
  onRetryCamera: () => void;
  onUploadFallback: (files: FileList) => void;
  onBackToLobby: () => void;
}

export const CameraPermissionError: React.FC<CameraPermissionErrorProps> = ({
  error,
  customMessage,
  onRetryCamera,
  onUploadFallback,
  onBackToLobby,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const headline =
    error?.message ||
    customMessage ||
    'Kamera belum dapat diakses pada perangkat ini.';

  return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-900/15 shadow-eco-card text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mx-auto">
        <CameraOff className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
          Akses Kamera &amp; Mode Alternatif
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-2">
          {headline}
        </h2>
        <p className="text-xs sm:text-sm text-eco-muted leading-relaxed">
          Pastikan Anda telah mengizinkan akses kamera pada pengaturan browser (ikon kunci di bilah alamat), atau gunakan fitur <strong>Unggah Foto</strong> untuk tetap membuat photo strip EcoCampus dari 3 foto di galeri Anda.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRetryCamera}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-eco-forest text-white hover:bg-eco-secondary font-extrabold text-sm transition-colors shadow-sm"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Coba Aktifkan Kamera Lagi</span>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-eco-soft text-eco-forest hover:bg-eco-leaf/25 border border-eco-leaf/40 font-extrabold text-sm transition-colors"
        >
          <Upload className="w-4 h-4" />
          <span>Unggah 3 Foto dari Perangkat</span>
        </button>
      </div>

      <div className="pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={onBackToLobby}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-eco-muted hover:text-eco-forest"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Pengantar Photo Booth</span>
        </button>
      </div>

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
  );
};
