import React from 'react';
import { Play, RotateCcw, Home, Volume2, VolumeX } from 'lucide-react';

interface PauseModalProps {
  isOpen: boolean;
  soundEnabled: boolean;
  onResume: () => void;
  onRestart: () => void;
  onQuitToLobby: () => void;
  onToggleSound: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  isOpen,
  soundEnabled,
  onResume,
  onRestart,
  onQuitToLobby,
  onToggleSound,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 z-30 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 rounded-3xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-dialog-title"
    >
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-7 text-center shadow-2xl border border-emerald-900/15 space-y-5">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
            Permainan Dijeda
          </span>
          <h3 id="pause-dialog-title" className="text-2xl font-extrabold text-eco-forest mt-1">
            Istirahat Sejenak
          </h3>
          <p className="text-xs text-eco-muted mt-1">
            Waktu, gerakan sampah, dan skor dibekukan sementara.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full py-3 px-4 rounded-2xl bg-eco-forest text-white hover:bg-eco-secondary font-extrabold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Lanjutkan Permainan</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="w-full py-3 px-4 rounded-2xl bg-eco-soft text-eco-forest hover:bg-eco-leaf/25 font-extrabold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi Ronde Ini</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="w-full py-3 px-4 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-eco-forest" />
                <span>Suara Efek: Aktif</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" />
                <span>Suara Efek: Nonaktif</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onQuitToLobby}
            className="w-full py-3 px-4 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-eco-forest hover:bg-slate-50 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Menu Game</span>
          </button>
        </div>
      </div>
    </div>
  );
};
