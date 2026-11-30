import React, { useState } from 'react';
import {
  Trophy,
  RotateCcw,
  ArrowRight,
  Home,
  BookOpen,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Heart,
  Zap,
  Target,
} from 'lucide-react';
import { GameRoundResult } from '../../game/types';
import { ACHIEVEMENTS } from '../../game/achievements';
import { WASTE_CATEGORIES } from '../../config/siteConfig';
import { AchievementCard } from './AchievementCard';
import { Button } from '../common/Button';

interface GameResultProps {
  result: GameRoundResult;
  allEarnedAchievements: string[];
  onPlayAgain: () => void;
  onNextLevel: () => void;
  onBackToLobby: () => void;
}

export const GameResult: React.FC<GameResultProps> = ({
  result,
  allEarnedAchievements,
  onPlayAgain,
  onNextLevel,
  onBackToLobby,
}) => {
  const [copiedShare, setCopiedShare] = useState(false);

  const handleCopyShare = async () => {
    const text = `Saya baru saja mencetak skor ${result.score} (Akurasi Klasifikasi ${result.classificationAccuracy}%, Combo Tertinggi ${result.highestCombo}x) di game Catch the Waste — EcoCampus UNY! Kenali • Pilah • Buang.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 3000);
    } catch {
      // Fallback
    }
  };

  const hasNextLevel = result.levelId < 3;
  const canProceedToNextLevel =
    hasNextLevel &&
    (result.unlockedNextLevel ||
      result.mode === 'practice' ||
      result.mode === 'demo');

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Main Result Summary Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-10 text-white shadow-xl ${
          result.completedSuccessfully
            ? 'bg-gradient-to-br from-eco-forest via-[#1b5e34] to-eco-secondary'
            : 'bg-gradient-to-br from-slate-800 via-slate-900 to-eco-forest'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-white/15 text-eco-lime">
                {result.levelName}
              </span>
              {result.isNewHighScore && (
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400 text-slate-950">
                  REKOR BARU PERANGKAT INI!
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {result.completedSuccessfully
                ? 'Ronde Selesai! Kerja Bagus!'
                : 'Nyawa Habis — Jangan Menyerah!'}
            </h2>
            <p className="text-sm text-emerald-100 max-w-xl">
              {result.unlockedNextLevel && result.levelId < 3
                ? `Selamat! Kamu mencapai akurasi ${result.classificationAccuracy}% dan membuka Level ${
                    result.levelId + 1
                  }!`
                : 'Tinjau hasil pemilahanmu di bawah ini untuk meningkatkan akurasi pada ronde berikutnya.'}
            </p>
          </div>

          {/* Score Box */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl px-6 py-5 text-center shrink-0">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-200 block">
              Total Skor Ronde
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold text-eco-lime mt-1">
              {result.score}
            </div>
            <div className="text-xs font-bold text-emerald-100 mt-1 flex items-center justify-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              <span>Rekor Level Ini: {result.highScore}</span>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
          <div className="bg-black/25 rounded-2xl p-3.5">
            <div className="text-[11px] text-emerald-200 font-semibold">
              Tangkapan Benar
            </div>
            <div className="text-2xl font-extrabold text-white mt-0.5">
              {result.correctCatches}
            </div>
          </div>
          <div className="bg-black/25 rounded-2xl p-3.5">
            <div className="text-[11px] text-emerald-200 font-semibold">
              Salah Kategori
            </div>
            <div className="text-2xl font-extrabold text-red-300 mt-0.5">
              {result.incorrectCatches}
            </div>
          </div>
          <div className="bg-black/25 rounded-2xl p-3.5">
            <div className="text-[11px] text-emerald-200 font-semibold">
              Sampah Terlewat
            </div>
            <div className="text-2xl font-extrabold text-amber-300 mt-0.5">
              {result.missedObjects}
            </div>
          </div>
          <div className="bg-black/25 rounded-2xl p-3.5">
            <div className="text-[11px] text-emerald-200 font-semibold flex items-center gap-1">
              <Target className="w-3 h-3" />
              <span>Akurasi Klasifikasi</span>
            </div>
            <div className="text-2xl font-extrabold text-eco-lime mt-0.5">
              {result.classificationAccuracy}%
            </div>
          </div>
          <div className="bg-black/25 rounded-2xl p-3.5">
            <div className="text-[11px] text-emerald-200 font-semibold">
              Tingkat Keberhasilan
            </div>
            <div className="text-2xl font-extrabold text-white mt-0.5">
              {result.overallSuccessRate}%
            </div>
          </div>
          <div className="bg-black/25 rounded-2xl p-3.5">
            <div className="text-[11px] text-emerald-200 font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-300" />
              <span>Combo / Sisa Nyawa</span>
            </div>
            <div className="text-xl font-extrabold text-white mt-0.5 flex items-center gap-2">
              <span>{result.highestCombo}x</span>
              <span className="text-red-300 text-sm inline-flex items-center gap-0.5">
                <Heart className="w-3.5 h-3.5 fill-current" />
                {result.mode === 'practice' ? '∞' : result.remainingLives}
              </span>
            </div>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onPlayAgain}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-eco-lime text-eco-forest hover:bg-[#72b512] font-extrabold text-sm transition-colors shadow-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Main Lagi</span>
            </button>

            {canProceedToNextLevel && (
              <button
                type="button"
                onClick={onNextLevel}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white text-eco-forest hover:bg-eco-soft font-extrabold text-sm transition-colors shadow-sm"
              >
                <span>Level Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onBackToLobby}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Menu Game</span>
            </button>

            <Button
              to="/edukasi"
              variant="outline"
              className="w-full sm:w-auto !bg-transparent !border-white/30 !text-white hover:!bg-white/10"
              icon={<BookOpen className="w-4 h-4" />}
              iconPosition="left"
            >
              Pelajari Jenis Sampah
            </Button>
          </div>

          <button
            type="button"
            onClick={handleCopyShare}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-black/25 hover:bg-black/40 text-xs font-bold text-emerald-100 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedShare ? 'Hasil Tersalin!' : 'Salin Hasil Skor'}</span>
          </button>
        </div>
      </div>

      {/* SECTION: PELAJARI KESALAHANMU */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              Evaluasi Edukasi Ronde Ini
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-eco-forest mt-0.5">
              Pelajari Kesalahanmu
            </h3>
          </div>
          <span className="text-xs font-bold text-eco-muted">
            Akurasi Klasifikasi = Benar ÷ Total Tertangkap ({result.correctCatches} ÷{' '}
            {result.correctCatches + result.incorrectCatches})
          </span>
        </div>

        {result.mistakes.length === 0 ? (
          <div className="p-6 rounded-2xl bg-eco-soft border border-eco-leaf/30 flex items-center gap-4">
            <CheckCircle2 className="w-8 h-8 text-eco-organic shrink-0" />
            <div>
              <h4 className="font-extrabold text-eco-forest text-base">
                Luar Biasa! Tidak Ada Kesalahan Pemilahan!
              </h4>
              <p className="text-xs sm:text-sm text-eco-text mt-0.5">
                Semua sampah yang kamu tangkap pada ronde ini telah masuk ke kategori tempat sampah yang tepat.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.mistakes.map((m) => {
              const correctCat = WASTE_CATEGORIES[m.item.category];
              return (
                <div
                  key={m.item.id}
                  className="p-4 rounded-2xl bg-eco-warm border border-emerald-900/10 flex items-start gap-3.5"
                >
                  <div
                    className="w-12 h-12 rounded-2xl p-2 shrink-0 border flex items-center justify-center"
                    style={{
                      backgroundColor: correctCat.bgLight,
                      borderColor: correctCat.borderLight,
                    }}
                  >
                    <img
                      src={m.item.sprite}
                      alt={m.item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-extrabold text-eco-forest text-sm">
                        {m.item.name}
                      </h4>
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-extrabold text-white"
                        style={{ backgroundColor: correctCat.color }}
                      >
                        Seharusnya: {correctCat.name}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-amber-800 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                      <span>
                        {m.reason === 'missed'
                          ? 'Terlewat jatuh ke tanah'
                          : `Tertangkap dengan wadah ${
                              m.selectedCategory !== 'missed'
                                ? WASTE_CATEGORIES[m.selectedCategory].shortName
                                : ''
                            }`}
                      </span>
                    </p>
                    <p className="text-xs text-eco-muted leading-relaxed">
                      {m.item.educationalExplanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Earned Achievements Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-4">
        <h3 className="text-lg font-extrabold text-eco-forest">
          Status Lencana Pencapaian
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ACHIEVEMENTS.map((ach) => (
            <AchievementCard
              key={ach.id}
              achievement={ach}
              isEarned={allEarnedAchievements.includes(ach.id)}
              isNewlyEarned={result.newlyEarnedAchievements.includes(ach.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
