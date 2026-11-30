import React from 'react';
import { Lock, CheckCircle2, Trophy, Clock, Heart } from 'lucide-react';
import { GAME_LEVELS, LevelConfig } from '../../config/gameConfig';
import { WASTE_CATEGORIES } from '../../config/siteConfig';

interface LevelSelectorProps {
  selectedLevelId: number;
  unlockedLevels: number[];
  highScores: Record<number, number>;
  allowAllUnlocked: boolean; // True in Practice or Exhibition Demo mode
  onSelectLevel: (levelId: number) => void;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({
  selectedLevelId,
  unlockedLevels,
  highScores,
  allowAllUnlocked,
  onSelectLevel,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {GAME_LEVELS.map((level: LevelConfig) => {
        const isUnlocked = allowAllUnlocked || unlockedLevels.includes(level.id);
        const isSelected = selectedLevelId === level.id;
        const bestScore = highScores[level.id] || 0;

        return (
          <button
            key={level.id}
            type="button"
            disabled={!isUnlocked}
            onClick={() => isUnlocked && onSelectLevel(level.id)}
            className={`text-left rounded-3xl p-5 border-2 transition-all flex flex-col justify-between relative overflow-hidden ${
              isSelected
                ? 'bg-eco-soft border-eco-forest shadow-eco-card ring-2 ring-eco-forest/20'
                : isUnlocked
                ? 'bg-white border-emerald-900/15 hover:border-eco-leaf hover:shadow-sm'
                : 'bg-slate-50 border-slate-200 opacity-75 cursor-not-allowed'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                    level.difficultyLabel === 'Mudah'
                      ? 'bg-emerald-100 text-emerald-900'
                      : level.difficultyLabel === 'Sedang'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-red-100 text-red-900'
                  }`}
                >
                  {level.difficultyLabel}
                </span>
                {isUnlocked ? (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-eco-forest">
                    <CheckCircle2 className="w-4 h-4 text-eco-organic" />
                    {isSelected ? 'Terpilih' : 'Terbuka'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                    <Lock className="w-3.5 h-3.5" />
                    Terkunci
                  </span>
                )}
              </div>

              <h3 className="text-lg font-extrabold text-eco-forest leading-snug">
                {level.name}
              </h3>
              <p className="text-xs font-bold text-eco-secondary mt-0.5">
                {level.locationInspiration}
              </p>
              <p className="text-xs text-eco-muted mt-2 leading-relaxed">
                {level.goalDescription}
              </p>

              {/* Active Categories in Level */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {level.categories.map((catId) => {
                  const cat = WASTE_CATEGORIES[catId];
                  return (
                    <span
                      key={catId}
                      className="px-2 py-0.5 rounded-md text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: cat.color }}
                    >
                      {cat.badgeText}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-emerald-900/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-eco-muted font-semibold">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {level.durationSeconds} dtk
                </span>
                <span className="inline-flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-red-500" />
                  {level.startingLives} nyawa
                </span>
                <span className="inline-flex items-center gap-1 text-eco-forest font-extrabold">
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  Rekor: {bestScore}
                </span>
              </div>

              {!isUnlocked && (
                <p className="text-[11px] text-amber-800 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-200 font-medium">
                  {level.unlockRequirementText}
                </p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};
