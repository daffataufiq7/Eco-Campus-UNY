import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { SURVEY_BEFORE_DATA } from '../../data/surveyBefore';

export const SortingHabitsChart: React.FC = () => {
  const { sortingHabits, sortingHabitSummary, disposalHabits, disposalHabitSummary } =
    SURVEY_BEFORE_DATA;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* C. WASTE SORTING HABITS (Donut Chart) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              C. Kebiasaan Memilah Sampah
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
              Basis: 25 Respons Terpilih
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-eco-forest mt-1">
            Distribusi Frekuensi Memilah Sampah
          </h3>
          <p className="text-xs sm:text-sm text-eco-muted mt-1">
            {sortingHabitSummary.explanation}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mt-6">
            <div className="sm:col-span-6 h-56 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sortingHabits}
                    dataKey="count"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {sortingHabits.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      `${value} respons (${Math.round((value / 25) * 100)}%)`,
                      name,
                    ]}
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #A7F3D0',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-extrabold text-eco-forest">25</span>
                <span className="text-[11px] font-bold text-eco-muted">Respons</span>
              </div>
            </div>

            {/* Legend & Accessible Table Summary */}
            <div className="sm:col-span-6 space-y-2.5">
              {sortingHabits.map((item) => (
                <div
                  key={item.category}
                  className="flex items-center justify-between text-xs sm:text-sm p-2 rounded-xl bg-eco-warm border border-slate-100"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span className="font-bold text-eco-text">{item.category}</span>
                  </div>
                  <div className="font-extrabold text-eco-forest">
                    {item.count}{' '}
                    <span className="text-eco-muted font-semibold">
                      ({item.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 p-3.5 rounded-2xl bg-eco-soft/70 border border-eco-leaf/30 text-xs text-eco-forest">
          <strong>Temuan Utama:</strong> Gabungan kategori <strong>Selalu (12%)</strong> dan{' '}
          <strong>Sering (32%)</strong> adalah <strong>44% (11/25 respons)</strong>.
        </div>
      </div>

      {/* D. WASTE DISPOSAL HABITS (Bar Chart Comparison) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              D. Kebiasaan Membuang Sampah ke Tempatnya
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
              Self-Reported (N = 25)
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-eco-forest mt-1">
            Membuang ke Tempat Sampah vs Memilah
          </h3>
          <p className="text-xs sm:text-sm text-eco-muted mt-1">
            {disposalHabitSummary.comparisonNote}
          </p>

          <div className="h-56 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={disposalHabits}
                margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 11, fill: '#173B2B', fontWeight: 600 }}
                />
                <YAxis
                  allowDecimals={false}
                  domain={[0, 15]}
                  tick={{ fontSize: 11, fill: '#64748B' }}
                />
                <Tooltip
                  formatter={(value: number) => [
                    `${value} respons (${Math.round((value / 25) * 100)}%)`,
                    'Membuang ke tempat sampah',
                  ]}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #A7F3D0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {disposalHabits.map((entry) => (
                    <Cell key={entry.category} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Screen-reader & quick comparison bar */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-eco-soft border border-eco-leaf/30">
              <div className="text-xs font-bold text-eco-muted">
                Sering/Selalu Membuang ke Tempatnya
              </div>
              <div className="text-2xl font-extrabold text-eco-forest mt-0.5">
                84% <span className="text-xs font-semibold">(21/25)</span>
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
              <div className="text-xs font-bold text-amber-900">
                Sering/Selalu Memilah sesuai Kategori
              </div>
              <div className="text-2xl font-extrabold text-amber-800 mt-0.5">
                44% <span className="text-xs font-semibold">(11/25)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          Rincian membuang pada tempatnya: <strong>Selalu: 11 (44%)</strong>,{' '}
          <strong>Sering: 10 (40%)</strong>, <strong>Kadang-kadang: 4 (16%)</strong>.
        </div>
      </div>
    </div>
  );
};
