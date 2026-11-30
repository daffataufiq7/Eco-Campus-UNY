import React from 'react';
import { Sparkles, Check } from 'lucide-react';
import { PHOTO_FILTERS, PhotoFilterId } from '../../utils/photoFilters';

interface FilterSelectorProps {
  selectedFilter: PhotoFilterId;
  onSelectFilter: (filterId: PhotoFilterId) => void;
  disabled?: boolean;
}

export const FilterSelector: React.FC<FilterSelectorProps> = ({
  selectedFilter,
  onSelectFilter,
  disabled = false,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-eco-forest uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-eco-secondary" />
          <span>Pilih Filter Foto</span>
        </span>
        <span className="text-[11px] font-semibold text-eco-muted">
          Diterapkan pada pratinjau &amp; hasil unduhan
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Filter Warna Foto"
        className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5"
      >
        {PHOTO_FILTERS.map((filter) => {
          const isSelected = selectedFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onSelectFilter(filter.id)}
              className={`shrink-0 px-3.5 py-2 rounded-2xl border-2 transition-all flex items-center gap-2.5 text-left ${
                isSelected
                  ? 'bg-eco-soft border-eco-forest shadow-sm'
                  : 'bg-white border-emerald-900/10 hover:border-eco-leaf'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {/* Small Filter Color Swatch Preview */}
              <div
                className="w-7 h-7 rounded-xl shrink-0 flex items-center justify-center text-white shadow-inner"
                style={{
                  backgroundColor: filter.previewBadgeColor,
                  filter: filter.cssFilter !== 'none' ? filter.cssFilter : undefined,
                }}
              >
                {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
              </div>

              <div>
                <div className="text-xs font-extrabold text-eco-forest leading-tight">
                  {filter.name}
                </div>
                <div className="text-[10px] font-semibold text-eco-muted">
                  {filter.indonesianLabel}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
