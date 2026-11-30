import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface SDGCardProps {
  number: number;
  badge: string;
  title: string;
  target: string;
  description: string;
  points: string[];
  iconPath: string;
  accentColor: string;
}

export const SDGCard: React.FC<SDGCardProps> = ({
  badge,
  title,
  target,
  description,
  points,
  iconPath,
  accentColor,
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between space-y-5">
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <img
            src={iconPath}
            alt={title}
            className="w-20 h-20 rounded-2xl shrink-0 shadow-sm"
          />
          <div>
            <span
              className="inline-block px-3 py-0.5 rounded-full text-xs font-extrabold text-white"
              style={{ backgroundColor: accentColor }}
            >
              {badge}
            </span>
            <h3 className="text-xl font-extrabold text-eco-forest mt-1.5 leading-snug">
              {title}
            </h3>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-eco-warm border border-emerald-900/10 text-xs font-bold text-eco-secondary">
          {target}
        </div>

        <p className="text-sm text-eco-text/90 leading-relaxed">{description}</p>

        <ul className="space-y-2 pt-1">
          {points.map((pt) => (
            <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-eco-text">
              <CheckCircle2 className="w-4 h-4 text-eco-organic shrink-0 mt-0.5" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
