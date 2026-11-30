import React from 'react';
import {
  FileText,
  MapPin,
  Brain,
  Recycle,
  Calendar,
  Info,
} from 'lucide-react';
import { SURVEY_BEFORE_DATA } from '../../data/surveyBefore';

export const SurveyOverview: React.FC = () => {
  const { context } = SURVEY_BEFORE_DATA;

  const cards = [
    {
      value: context.totalSubmittedResponses,
      label: 'Respons Terkumpul',
      sub: 'Total pengisian kuesioner masuk (termasuk pengisian berulang)',
      icon: <FileText className="w-6 h-6" />,
      badge: 'Populasi Formulir',
    },
    {
      value: context.selectedLocationResponses,
      label: 'Respons pada Titik Proyek',
      sub: `Basis analisis utama (mencakup ${context.uniqueIndividualsInSelected} individu unik)`,
      icon: <MapPin className="w-6 h-6" />,
      badge: 'N = 25 Respons',
    },
    {
      value: '99%',
      label: 'Jawaban Pengetahuan Benar',
      sub: '99 dari 100 butir jawaban benar (4 soal dasar × 25 respons)',
      icon: <Brain className="w-6 h-6" />,
      badge: 'Indikator Pengetahuan',
    },
    {
      value: '44%',
      label: 'Sering atau Selalu Memilah',
      sub: '11 dari 25 respons terpilih (3 Selalu + 8 Sering)',
      icon: <Recycle className="w-6 h-6" />,
      badge: 'Indikator Kebiasaan',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Context Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-emerald-900/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-eco-soft text-eco-forest flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              Periode Survei Awal (Before) • {context.surveyPeriod}
            </div>
            <p className="text-xs sm:text-sm text-eco-text font-medium mt-0.5">
              {context.denominatorClarification}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 shrink-0 self-start md:self-center">
          <Info className="w-3.5 h-3.5 text-amber-700" />
          Survei Eksploratif (Non-Representatif UNY)
        </span>
      </div>

      {/* 4 Headline Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {cards.map((c) => (
          <div
            key={c.label}
            className="bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center border border-eco-leaf/20">
                {c.icon}
              </div>
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
                {c.badge}
              </span>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-eco-forest tracking-tight">
                {c.value}
              </div>
              <div className="text-sm font-extrabold text-eco-text mt-1">
                {c.label}
              </div>
              <p className="text-xs text-eco-muted mt-1.5 leading-snug">
                {c.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
