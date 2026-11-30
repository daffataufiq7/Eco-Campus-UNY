import React from 'react';
import { AlertTriangle, Recycle, CheckCircle2 } from 'lucide-react';
import { WasteItem } from '../../data/wasteItems';
import { WASTE_CATEGORIES } from '../../config/siteConfig';

interface WasteResultCardProps {
  item: WasteItem;
}

export const WasteResultCard: React.FC<WasteResultCardProps> = ({ item }) => {
  const category = WASTE_CATEGORIES[item.category];

  return (
    <div className="bg-white rounded-2xl p-5 border border-emerald-900/10 shadow-sm hover:shadow-eco-card transition-all duration-200 flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl p-2 shrink-0 border flex items-center justify-center"
              style={{
                backgroundColor: category.bgLight,
                borderColor: category.borderLight,
              }}
            >
              <img
                src={item.sprite}
                alt={item.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white"
                style={{ backgroundColor: category.color }}
              >
                {category.name}
              </span>
              <h4 className="font-extrabold text-eco-forest text-base mt-1 leading-snug">
                {item.name}
              </h4>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-eco-muted mt-3 leading-relaxed">
          {item.description}
        </p>

        <div className="mt-3.5 space-y-2 text-xs">
          <div className="p-3 rounded-xl bg-eco-soft/70 border border-eco-leaf/25 text-eco-text">
            <div className="font-extrabold text-eco-forest flex items-center gap-1.5 mb-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-eco-organic shrink-0" />
              <span>Instruksi Pemilahan &amp; Penanganan:</span>
            </div>
            <p className="leading-relaxed">{item.handlingInstructions}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700">
            <div className="font-bold text-slate-800 flex items-center gap-1.5 mb-0.5">
              <Recycle className="w-3.5 h-3.5 text-eco-secondary shrink-0" />
              <span>Catatan Daur Ulang / Pengolahan:</span>
            </div>
            <p className="leading-relaxed">{item.recyclabilityNote}</p>
          </div>

          {item.conditionalNote && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{item.conditionalNote}</span>
            </div>
          )}
        </div>
      </div>

      {item.aliases.length > 0 && (
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-400">Kata kunci:</span>
          {item.aliases.slice(0, 4).map((alias) => (
            <span
              key={alias}
              className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium"
            >
              {alias}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
