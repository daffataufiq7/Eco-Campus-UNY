import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { SURVEY_BEFORE_DATA } from '../../data/surveyBefore';

export const ImprovementChart: React.FC = () => {
  const { improvementPriorities, educationInterest } = SURVEY_BEFORE_DATA;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* F. IMPROVEMENT PRIORITIES (7 cols) */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              F. Prioritas Kebutuhan Perbaikan di Kampus
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
              Multi-Pilihan (Relatif terhadap 25 Respons)
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-eco-forest mt-1">
            Solusi yang Paling Diharapkan Responden
          </h3>
          <p className="text-xs text-eco-muted mt-1">
            Responden dapat memilih lebih dari satu usulan perbaikan. Persentase dihitung relatif terhadap 25 respons terpilih.
          </p>

          <div className="mt-6 space-y-4">
            {improvementPriorities.map((item, idx) => (
              <div
                key={item.priority}
                className="p-3.5 rounded-2xl bg-eco-warm border border-emerald-900/10 space-y-2"
              >
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-extrabold text-eco-forest">
                    {idx + 1}. {item.priority}
                  </span>
                  <span className="font-extrabold text-eco-secondary">
                    {item.count} / 25 ({item.percentageOfSelected}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-emerald-950/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-eco-forest transition-all duration-500"
                    style={{ width: `${item.percentageOfSelected}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* H. EDUCATION INTEREST (5 cols) */}
      <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              H. Ketertarikan Media Edukasi
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
              Basis: 25 Respons
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-eco-forest mt-1">
            Minat terhadap Kampanye &amp; Edukasi Pemilahan
          </h3>
          <p className="text-xs text-eco-muted mt-1">
            Sebanyak 13 dari 25 respons (52%) menyatakan tertarik atau sangat tertarik, dan 8 respons (32%) bersikap netral.
          </p>

          <div className="h-56 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={educationInterest}
                margin={{ top: 10, right: 10, left: -20, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="level"
                  tick={{ fontSize: 10, fill: '#173B2B', fontWeight: 600 }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                />
                <YAxis
                  allowDecimals={false}
                  domain={[0, 12]}
                  tick={{ fontSize: 11, fill: '#64748B' }}
                />
                <Tooltip
                  formatter={(value: number) => [
                    `${value} respons (${Math.round((value / 25) * 100)}%)`,
                    'Jumlah Respons',
                  ]}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #A7F3D0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {educationInterest.map((entry) => (
                    <Cell key={entry.level} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          {educationInterest.map((item) => (
            <div
              key={item.level}
              className="px-3 py-1.5 rounded-xl bg-eco-warm border border-slate-100 flex items-center justify-between"
            >
              <span className="font-semibold text-eco-text truncate mr-1">
                {item.level}
              </span>
              <span className="font-extrabold text-eco-forest shrink-0">
                {item.count} ({item.percentage}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
