import React, { useEffect } from 'react';
import { X, Keyboard, Smartphone, Zap, Heart } from 'lucide-react';
import { WASTE_CATEGORY_LIST } from '../../config/siteConfig';

interface GameTutorialProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GameTutorial: React.FC<GameTutorialProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-emerald-900/15 max-h-[90vh] overflow-y-auto space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              Panduan Bermain Catch the Waste
            </span>
            <h2
              id="tutorial-modal-title"
              className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-1"
            >
              Cara Bermain &amp; Kontrol Permainan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-eco-forest hover:bg-slate-100"
            aria-label="Tutup panduan bermain"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Desktop & Mobile Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-2.5">
            <div className="flex items-center gap-2 font-extrabold text-eco-forest text-sm">
              <Keyboard className="w-4 h-4 text-eco-secondary" />
              <span>Kontrol Desktop (Keyboard / Mouse)</span>
            </div>
            <ul className="text-xs text-eco-text space-y-1.5">
              <li>
                • <strong>Panah Kiri / A</strong>: Geser tempat sampah ke kiri
              </li>
              <li>
                • <strong>Panah Kanan / D</strong>: Geser tempat sampah ke kanan
              </li>
              <li>
                • <strong>Geser di Kanvas</strong>: Tahan &amp; geser tempat sampah
              </li>
              <li>
                • <strong>Angka 1, 2, 3, 4</strong>: Ganti kategori tempat sampah
              </li>
              <li>
                • <strong>Esc / P</strong>: Jeda (Pause) atau lanjutkan permainan
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-2.5">
            <div className="flex items-center gap-2 font-extrabold text-eco-forest text-sm">
              <Smartphone className="w-4 h-4 text-eco-secondary" />
              <span>Kontrol Seluler (Layar Sentuh)</span>
            </div>
            <ul className="text-xs text-eco-text space-y-1.5">
              <li>
                • <strong>Sentuh &amp; Geser</strong> langsung tempat sampah di area permainan secara horizontal.
              </li>
              <li>
                • Atau gunakan <strong>Tombol Kiri / Kanan Besar</strong> di bawah layar.
              </li>
              <li>
                • Ketuk salah satu dari <strong>4 Tombol Kategori Warna</strong> kapan saja saat sampah sedang jatuh.
              </li>
            </ul>
          </div>
        </div>

        {/* Category Key Reference */}
        <div>
          <h3 className="text-sm font-extrabold text-eco-forest mb-2.5">
            Empat Kategori Tempat Sampah:
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {WASTE_CATEGORY_LIST.map((cat) => (
              <div
                key={cat.id}
                className="p-3 rounded-xl border text-center"
                style={{
                  backgroundColor: cat.bgLight,
                  borderColor: cat.borderLight,
                  color: cat.textDark,
                }}
              >
                <span
                  className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold text-white mb-1"
                  style={{ backgroundColor: cat.color }}
                >
                  Tombol [{cat.keyboardKey}]
                </span>
                <div className="font-extrabold text-xs">{cat.shortName}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scoring & Rules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-eco-soft border border-eco-leaf/30 space-y-1.5">
            <div className="flex items-center gap-1.5 font-extrabold text-eco-forest">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Sistem Skor &amp; Combo</span>
            </div>
            <p className="text-eco-text">
              • Tangkapan benar: <strong>+10 poin</strong>
            </p>
            <p className="text-eco-text">
              • 3 benar berturut-turut: <strong>Combo x1.5 (+15 poin)</strong>
            </p>
            <p className="text-eco-text">
              • 5+ benar berturut-turut: <strong>Combo x2.0 (+20 poin)</strong>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 space-y-1.5">
            <div className="flex items-center gap-1.5 font-extrabold text-red-900">
              <Heart className="w-4 h-4 text-red-600" />
              <span>Nyawa &amp; Mode Latihan</span>
            </div>
            <p className="text-red-950">
              • Salah kategori atau sampah jatuh ke tanah mengurangi <strong>1 nyawa</strong> dan mereset combo.
            </p>
            <p className="text-red-950">
              • Gunakan <strong>Mode Latihan</strong> jika ingin belajar tanpa pengurangan nyawa!
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-eco-forest text-white font-extrabold text-sm hover:bg-eco-secondary transition-colors"
          >
            Mengerti, Siap Bermain!
          </button>
        </div>
      </div>
    </div>
  );
};
