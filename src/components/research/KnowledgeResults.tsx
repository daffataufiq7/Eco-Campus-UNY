import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { SURVEY_BEFORE_DATA } from '../../data/surveyBefore';

export const KnowledgeResults: React.FC = () => {
  const { knowledgeResults } = SURVEY_BEFORE_DATA;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
            G. Hasil Uji Pengetahuan Dasar
          </span>
          <h3 className="text-2xl font-extrabold text-eco-forest">
            99% Jawaban Identifikasi Dasar Benar (99 dari 100 Jawaban)
          </h3>
          <p className="text-xs sm:text-sm text-eco-muted leading-relaxed">
            {knowledgeResults.scopeExplanation}
          </p>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Catatan Interpretasi:</strong> Skor 99% menunjukkan responden sudah mampu membedakan contoh dasar organik vs nonorganik, bukan klaim bahwa mahasiswa telah menguasai seluruh teknis pengelolaan limbah B3 atau kemasan residu multilapis.
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {knowledgeResults.breakdown.map((q) => (
            <div
              key={q.item}
              className="p-5 rounded-2xl bg-eco-warm border border-emerald-900/10 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold text-eco-muted uppercase">
                    Objek Pertanyaan
                  </span>
                  <h4 className="text-base font-extrabold text-eco-forest mt-0.5">
                    {q.item}
                  </h4>
                </div>
                <CheckCircle2 className="w-5 h-5 text-eco-organic shrink-0" />
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold text-eco-forest">
                    {q.correct}/{q.total}
                  </span>
                  <span className="text-xs font-extrabold text-eco-secondary">
                    {q.percentage}% Benar
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-emerald-950/10 mt-2 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-eco-organic"
                    style={{ width: `${q.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
