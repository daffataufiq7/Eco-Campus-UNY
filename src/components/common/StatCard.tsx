import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface StatCardProps {
  value: number | string;
  suffix?: string;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
  accentColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  value,
  suffix = '',
  label,
  sublabel,
  icon,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const numericTarget = typeof value === 'number' ? value : null;
  const [displayCount, setDisplayCount] = useState<number>(
    prefersReducedMotion && numericTarget !== null ? numericTarget : 0
  );

  useEffect(() => {
    if (numericTarget === null) return;
    if (prefersReducedMotion) {
      setDisplayCount(numericTarget);
      return;
    }

    let startTimestamp: number | null = null;
    const duration = 900;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(eased * numericTarget));
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [numericTarget, prefersReducedMotion]);

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-emerald-900/10 shadow-eco-card hover:shadow-eco-hover transition-all duration-200 flex items-start gap-4 h-full">
      {icon && (
        <div
          className="w-12 h-12 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center shrink-0 border border-eco-leaf/20"
          aria-hidden="true"
        >
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <div className="text-2xl sm:text-3xl font-extrabold text-eco-forest tracking-tight">
          {numericTarget !== null ? displayCount : value}
          {suffix}
        </div>
        <div className="mt-0.5 text-sm font-bold text-eco-text">{label}</div>
        {sublabel && (
          <p className="mt-1 text-xs text-eco-muted leading-snug">{sublabel}</p>
        )}
      </div>
    </div>
  );
};
