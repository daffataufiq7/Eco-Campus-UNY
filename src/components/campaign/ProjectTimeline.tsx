import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { PROJECT_TIMELINE } from '../../data/campaignActivities';

export const ProjectTimeline: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card space-y-6">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
          D. Tahapan Pelaksanaan Proyek
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-eco-forest mt-1">
          Alur Pengembangan Proyek EcoCampus
        </h2>
        <p className="text-sm text-eco-muted mt-1">
          Membedakan secara transparan antara aktivitas yang telah selesai dilaksanakan dan tahapan evaluasi/presentasi lanjutan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {PROJECT_TIMELINE.map((phase) => {
          const isCompleted = phase.status === 'completed';
          return (
            <div
              key={phase.id}
              className={`rounded-2xl p-5 border flex flex-col justify-between space-y-4 ${
                isCompleted
                  ? 'bg-eco-soft/60 border-eco-leaf/40'
                  : 'bg-eco-warm border-slate-200'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-8 h-8 rounded-xl bg-eco-forest text-white font-extrabold text-xs flex items-center justify-center">
                    0{phase.phaseNumber}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isCompleted
                        ? 'bg-emerald-700 text-white'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {phase.statusLabel}
                  </span>
                </div>

                <h3 className="font-extrabold text-eco-forest text-base">
                  Fase {phase.phaseNumber}: {phase.title}
                </h3>
                <p className="text-xs text-eco-muted leading-relaxed">
                  {phase.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-3 border-t border-emerald-900/10 text-xs">
                {phase.verifiedActivities.map((act) => (
                  <li key={act.text} className="flex items-start gap-2">
                    {act.isConfirmed ? (
                      <CheckCircle2 className="w-4 h-4 text-eco-organic shrink-0 mt-0.5" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <span
                      className={
                        act.isConfirmed
                          ? 'text-eco-text font-medium'
                          : 'text-slate-500 italic'
                      }
                    >
                      {act.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};
