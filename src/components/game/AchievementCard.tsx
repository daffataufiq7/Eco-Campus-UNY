import React from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { AchievementDefinition } from '../../game/achievements';

interface AchievementCardProps {
  achievement: AchievementDefinition;
  isEarned: boolean;
  isNewlyEarned?: boolean;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  isEarned,
  isNewlyEarned = false,
}) => {
  return (
    <div
      className={`rounded-2xl p-4 border transition-all flex items-start gap-3.5 ${
        isEarned
          ? 'bg-white border-eco-leaf/40 shadow-sm'
          : 'bg-slate-50/80 border-slate-200 opacity-75'
      }`}
    >
      <div className="relative w-12 h-12 shrink-0">
        <img
          src={achievement.badgeSvg}
          alt={achievement.title}
          className={`w-full h-full object-contain ${!isEarned ? 'grayscale opacity-50' : ''}`}
        />
        {isEarned ? (
          <CheckCircle2 className="w-4 h-4 text-eco-organic bg-white rounded-full absolute -bottom-1 -right-1" />
        ) : (
          <Lock className="w-4 h-4 text-slate-400 bg-white rounded-full p-0.5 absolute -bottom-1 -right-1" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="font-extrabold text-eco-forest text-sm leading-tight">
            {achievement.title}
          </h4>
          {isNewlyEarned && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-eco-lime text-eco-forest">
              BARU!
            </span>
          )}
        </div>
        <div className="text-[11px] font-bold text-eco-secondary">
          {achievement.indonesianTitle}
        </div>
        <p className="text-xs text-eco-muted mt-1 leading-snug">
          {achievement.description}
        </p>
      </div>
    </div>
  );
};
