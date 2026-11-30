import React, { useState } from 'react';
import {
  Play,
  HelpCircle,
  Trophy,
  Volume2,
  VolumeX,
  Sparkles,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { StoredGameProgress } from '../../utils/storage';
import { GameMode } from '../../game/types';
import { ACHIEVEMENTS } from '../../game/achievements';
import { LevelSelector } from './LevelSelector';
import { AchievementCard } from './AchievementCard';

interface GameLobbyProps {
  progress: StoredGameProgress;
  selectedLevelId: number;
  gameMode: GameMode;
  onSelectLevel: (levelId: number) => void;
  onSelectMode: (mode: GameMode) => void;
  onStartGame: (levelId: number, mode: GameMode) => void;
  onOpenTutorial: () => void;
  onToggleSound: () => void;
  onResetProgress: () => void;
}

export const GameLobby: React.FC<GameLobbyProps> = ({
  progress,
  selectedLevelId,
  gameMode,
  onSelectLevel,
  onSelectMode,
  onStartGame,
  onOpenTutorial,
  onToggleSound,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalBestScore =
    (progress.highScores[1] || 0) +
    (progress.highScores[2] || 0) +
    (progress.highScores[3] || 0);

  return (
    <div className="space-y-10">
      {/* Main Arcade Banner */}
      <div className="bg-gradient-to-br from-eco-forest via-[#1b5e34] to-eco-secondary rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-white/15 text-eco-lime border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                EcoGame • 2D Educational Arcade
              </span>
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-black/25 hover:bg-black/40 text-white transition-colors"
              >
                {progress.soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-eco-lime" />
                    <span>Suara: Aktif</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-slate-300" />
                    <span>Suara: Nonaktif</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Catch the Waste
              </h1>
              <p className="text-lg sm:text-xl font-bold text-eco-lime mt-1">
                Tangkap Sampah, Selamatkan Kampus!
              </p>
            </div>

            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed max-w-xl">
              Gerakkan tempat sampah, pilih kategori yang tepat, dan tangkap sampah sebelum menyentuh tanah. Semakin banyak sampah yang dipilah dengan benar, semakin tinggi skormu.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onStartGame(selectedLevelId, gameMode)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-eco-lime text-eco-forest hover:bg-[#72b512] font-extrabold text-base shadow-lg transition-all active:scale-95"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Mulai Bermain</span>
              </button>

              <button
                type="button"
                onClick={onOpenTutorial}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-extrabold text-sm transition-all"
              >
                <HelpCircle className="w-5 h-5" />
                <span>Cara Bermain</span>
              </button>
            </div>
          </div>

          {/* Right Arcade Preview & Local Device High Score */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-300" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-100">
                    Rekor pada perangkat ini
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-200">
                  {progress.totalSessionsPlayed} sesi dimainkan
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                <div className="bg-black/20 rounded-2xl p-2.5 sm:p-3">
                  <div className="text-[10px] sm:text-xs text-emerald-200 font-semibold leading-tight">
                    Total Skor
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-white mt-1">
                    {totalBestScore}
                  </div>
                </div>
                <div className="bg-black/20 rounded-2xl p-2.5 sm:p-3">
                  <div className="text-[10px] sm:text-xs text-emerald-200 font-semibold leading-tight">
                    Combo Terbaik
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-eco-lime mt-1">
                    {progress.bestCombo}x
                  </div>
                </div>
                <div className="bg-black/20 rounded-2xl p-2.5 sm:p-3">
                  <div className="text-[10px] sm:text-xs text-emerald-200 font-semibold leading-tight">
                    Lencana
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-amber-300 mt-1">
                    {progress.achievements.length}/{ACHIEVEMENTS.length}
                  </div>
                </div>
              </div>

              {/* Character & Falling Waste Visual */}
              <div className="bg-white/95 rounded-2xl p-4 flex items-center justify-around">
                <img
                  src="/assets/game/sprites/banana-peel.svg"
                  alt="Kulit Pisang"
                  className="w-11 h-11 object-contain animate-bounce"
                />
                <img
                  src="/assets/game/bins/organic-bin.svg"
                  alt="Karakter Tempat Sampah"
                  className="w-20 h-16 object-contain"
                />
                <img
                  src="/assets/game/sprites/plastic-bottle.svg"
                  alt="Botol Plastik"
                  className="w-11 h-11 object-contain animate-bounce"
                />
                <img
                  src="/assets/game/sprites/battery.svg"
                  alt="Baterai"
                  className="w-11 h-11 object-contain animate-bounce"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Selector: Normal vs Practice vs Exhibition Demo */}
      <div className="bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-eco-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-eco-forest">
              1. Pilih Mode Permainan
            </h2>
            <p className="text-xs sm:text-sm text-eco-muted">
              Gunakan Mode Normal untuk membuka level, Mode Latihan untuk belajar tanpa batas nyawa, atau Mode Pameran 30 detik.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              id: 'normal' as GameMode,
              title: 'Mode Arcade Normal',
              badge: 'Utama',
              desc: 'Mainkan ronde penuh (60–75 detik) dengan 5 nyawa. Raih akurasi ≥ 60% untuk membuka level berikutnya.',
            },
            {
              id: 'practice' as GameMode,
              title: 'Mode Latihan (Bebas Tekanan)',
              badge: 'Edukasi',
              desc: 'Tanpa kehilangan nyawa & semua level terbuka. Cocok untuk mempelajari klasifikasi setiap jenis sampah.',
            },
            {
              id: 'demo' as GameMode,
              title: 'Mode Demo Pameran (30 Detik)',
              badge: 'Pameran UNY',
              desc: 'Ronde kilat 30 detik dengan semua level terbuka, dirancang khusus untuk demonstrasi langsung di pameran proyek.',
            },
          ].map((m) => {
            const isSelected = gameMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMode(m.id)}
                className={`text-left p-4 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'bg-eco-soft border-eco-forest shadow-sm'
                    : 'bg-eco-warm/60 border-emerald-900/10 hover:border-eco-leaf'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-extrabold text-eco-forest text-sm">
                    {m.title}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isSelected
                        ? 'bg-eco-forest text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {m.badge}
                  </span>
                </div>
                <p className="text-xs text-eco-muted leading-relaxed">{m.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Level Selection */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-eco-forest">
              2. Pilih Level Lingkungan Kampus
            </h2>
            <p className="text-xs sm:text-sm text-eco-muted">
              Setiap latar terinspirasi dari titik observasi proyek EcoCampus (ilustrasi artistik).
            </p>
          </div>
          {gameMode !== 'normal' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900">
              <ShieldCheck className="w-4 h-4" />
              Semua Level Terbuka pada Mode Ini
            </span>
          )}
        </div>

        <LevelSelector
          selectedLevelId={selectedLevelId}
          unlockedLevels={progress.unlockedLevels}
          highScores={progress.highScores}
          allowAllUnlocked={gameMode === 'practice' || gameMode === 'demo'}
          onSelectLevel={onSelectLevel}
        />
      </div>

      {/* Achievements Collection & Local Storage Management */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-eco-forest">
              Koleksi Lencana Pencapaian (Achievements)
            </h2>
            <p className="text-xs sm:text-sm text-eco-muted">
              Disimpan secara lokal pada perangkat ini. Raih kelima lencana melalui permainan nyata!
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-red-700 hover:bg-red-50 border border-slate-200 transition-colors self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progres Perangkat Ini</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-xl border border-red-200">
              <span className="text-xs font-bold text-red-900">Hapus rekor lokal?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-extrabold hover:bg-red-700"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 rounded-lg bg-white text-slate-700 text-xs font-bold border border-slate-200"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach) => (
            <AchievementCard
              key={ach.id}
              achievement={ach}
              isEarned={progress.achievements.includes(ach.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
