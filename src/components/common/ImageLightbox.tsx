import React, { useEffect } from 'react';
import { X, Download } from 'lucide-react';

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  caption?: string;
  downloadFilename?: string;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  onClose,
  imageUrl,
  title,
  caption,
  downloadFilename,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/15 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-eco-warm">
          <div>
            <h3 className="font-bold text-eco-forest text-base sm:text-lg">{title}</h3>
            {caption && <p className="text-xs text-eco-muted mt-0.5">{caption}</p>}
          </div>
          <div className="flex items-center gap-2">
            {downloadFilename && (
              <a
                href={imageUrl}
                download={downloadFilename}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-eco-soft text-eco-forest hover:bg-eco-leaf/20 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Unduh</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:text-eco-forest hover:bg-slate-100 transition-colors"
              aria-label="Tutup pratinjau gambar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-4 sm:p-6 overflow-auto bg-slate-900/5 flex items-center justify-center">
          <img
            src={imageUrl}
            alt={title}
            className="max-h-[72vh] w-auto object-contain rounded-xl shadow-sm"
          />
        </div>
      </div>
    </div>
  );
};
