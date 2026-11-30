import React from 'react';
import { Info } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  className = '',
}) => {
  return (
    <div
      className={`bg-white rounded-2xl border border-dashed border-emerald-900/20 p-8 sm:p-10 text-center max-w-xl mx-auto ${className}`}
    >
      <div className="w-12 h-12 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center mx-auto mb-4">
        {icon || <Info className="w-6 h-6" />}
      </div>
      <h3 className="text-lg font-bold text-eco-forest">{title}</h3>
      <p className="mt-2 text-sm text-eco-muted leading-relaxed">{description}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
};
