import React from 'react';
import {
  Heart,
  Pause,
  Volume2,
  VolumeX,
  Zap,
  Clock,
  CheckCircle2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { LiveHUDState } from '../../hooks/useGame';
import { GameMode } from '../../game/types';
import { WASTE_CATEGORIES } from '../../config/siteConfig';
import { formatTimeMMSS } from '../../utils/formatters';

interface GameHUDProps {
  levelName: string;
  mode: GameMode;
  hud: LiveHUDState;
  maxLives: number;
  soundEnabled: boolean;
  isFullscreen: boolean;
  onTogglePause: () => void;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  levelName,
  mode,
  hud,
  maxLives,
  soundEnabled,
  isFullscreen,
  onTogglePause,
  onToggleSound,
  onToggleFullscreen,
}) => {
  const activeCat = WASTE_CATEGORIES[hud.selectedCategory];

  return (
    <div className="space-y-2">
      {/* Main Top HUD Bar */}
      <div className="bg-white rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 border border-emerald-900/15 shadow-sm flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        {/* Top-Left: Score & Combo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-xl bg-eco-forest text-white">
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-emerald-200 block">
              Skor
            </span>
            <span
              className="text-lg sm:text-2xl font-extrabold leading-none"
              aria-live="polite"
            >
              {hud.score}
            </span>
          </div>

          <div
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border flex items-center gap-1 sm:gap-1.5 ${
              hud.combo >= 3
                ? 'bg-amber-100 border-amber-400 text-amber-950 animate-pulse'
                : 'bg-eco-warm border-slate-200 text-eco-muted'
            }`}
          >
            <Zap
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                hud.combo >= 3 ? 'text-amber-600 fill-amber-500' : 'text-slate-400'
              }`}
            />
            <div className="text-[11px] sm:text-xs">
              <span className="font-extrabold block leading-none">
                {hud.combo}x
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold">
                x{hud.comboMultiplier}
              </span>
            </div>
          </div>
        </div>

        {/* Top-Center: Timer & Level Info */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-xl border flex items-center gap-1.5 sm:gap-2 ${
              hud.remainingSeconds <= 10
                ? 'bg-red-50 border-red-300 text-red-700'
                : 'bg-eco-soft border-eco-leaf/30 text-eco-forest'
            }`}
          >
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="text-base sm:text-xl font-extrabold font-mono">
              {formatTimeMMSS(hud.remainingSeconds)}
            </span>
          </div>

          <div className="hidden lg:block text-xs">
            <div className="font-extrabold text-eco-forest">{levelName}</div>
            <div className="text-eco-muted font-semibold">
              {mode === 'practice'
                ? 'Mode Latihan (Tanpa Kehilangan Nyawa)'
                : mode === 'demo'
                ? 'Mode Pameran Cepat (30 Detik)'
                : 'Mode Arcade Normal'}
            </div>
          </div>
        </div>

        {/* Top-Right: Lives, Sound, Fullscreen & Pause */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 ml-auto sm:ml-0">
          {mode === 'practice' ? (
            <span className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-900 text-[11px] sm:text-xs font-extrabold">
              Nyawa ∞
            </span>
          ) : (
            <div
              className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-red-50 border border-red-200"
              aria-label={`Sisa nyawa: ${hud.lives} dari ${maxLives}`}
            >
              {Array.from({ length: maxLives }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`w-3.5 h-3.5 sm:w-5 sm:h-5 transition-all ${
                    idx < hud.lives
                      ? 'text-red-500 fill-red-500 scale-100'
                      : 'text-slate-300 scale-90'
                  }`}
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            className="p-2 rounded-xl bg-eco-warm hover:bg-eco-soft text-eco-forest border border-slate-200 transition-colors"
            aria-label={soundEnabled ? 'Matikan suara game' : 'Nyalakan suara game'}
            title={soundEnabled ? 'Suara Aktif' : 'Suara Mati'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="hidden sm:inline-flex p-2 rounded-xl bg-eco-warm hover:bg-eco-soft text-eco-forest border border-slate-200 transition-colors"
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
            title="Mode Layar Penuh"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>

          <button
            type="button"
            onClick={onTogglePause}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-2 rounded-xl bg-eco-forest text-white hover:bg-eco-secondary font-extrabold text-xs transition-colors"
            aria-label="Jeda permainan"
          >
            <Pause className="w-4 h-4" />
            <span className="hidden sm:inline">Jeda</span>
          </button>
        </div>
      </div>

      {/* Secondary Status & Educational Feedback Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-xl bg-white border border-emerald-900/10 text-xs">
        <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-eco-muted">Wadah:</span>
            <span
              className="px-2.5 py-0.5 rounded-full text-white font-extrabold text-[11px] sm:text-xs"
              style={{ backgroundColor: activeCat.color }}
            >
              [{activeCat.keyboardKey}] {activeCat.shortName}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-bold text-eco-forest text-[11px] sm:text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic shrink-0" />
            <span>Benar: {hud.correctCatches}</span>
          </span>
        </div>

        {hud.educationalBanner && (
          <div
            className={`font-semibold px-2.5 py-1 rounded-lg text-[11px] sm:text-xs leading-snug break-words sm:truncate ${
              hud.educationalBanner.type === 'warning'
                ? 'bg-red-50 text-red-800 border border-red-200'
                : hud.educationalBanner.type === 'success'
                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                : 'bg-slate-100 text-slate-700'
            }`}
            role="status"
            aria-live="polite"
          >
            {hud.educationalBanner.text}
          </div>
        )}
      </div>
    </div>
  );
};
