import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { SURVEY_BEFORE_DATA } from '../../data/surveyBefore';

export const WasteObstaclesChart: React.FC = () => {
  const { projectLocations, mainObstacles } = SURVEY_BEFORE_DATA;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* B. PROJECT LOCATION CHART (5 cols) */}
      <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              B. Titik Lokasi Observasi Proyek
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
              Multi-Pilihan (N = 25)
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-eco-forest mt-1">
            Sebaran Lokasi pada Respons Terpilih
          </h3>
          <p className="text-xs text-eco-muted mt-1">
            Responden dapat memilih lebih dari satu lokasi aktivitas di sekitar titik proyek.
          </p>

          <div className="h-52 mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={projectLocations}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" domain={[0, 25]} tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis
                  type="category"
                  dataKey="location"
                  width={130}
                  tick={{ fontSize: 11, fill: '#173B2B', fontWeight: 700 }}
                />
                <Tooltip
                  formatter={(value: number) => [
                    `${value} respons (${Math.round((value / 25) * 100)}% dari 25 respons)`,
                    'Frekuensi Lokasi',
                  ]}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #A7F3D0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#35874A" radius={[0, 8, 8, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <ul className="mt-4 space-y-2 text-xs">
          {projectLocations.map((loc) => (
            <li
              key={loc.location}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-eco-warm border border-slate-100"
            >
              <span className="font-bold text-eco-text">{loc.location}</span>
              <span className="font-extrabold text-eco-forest">
                {loc.count} respons ({loc.percentageOfSelected}%)
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* E. MAIN OBSTACLES (7 cols) */}
      <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-eco-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              E. Kendala Utama Pemilahan
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-eco-soft text-eco-forest">
              Terurut (N = 25 Respons)
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-eco-forest mt-1">
            Hambatan yang Dilaporkan Mahasiswa Saat Memilah Sampah
          </h3>
          <p className="text-xs text-eco-muted mt-1">
            Kejelasan label (9 respons) dan jarak/ketersediaan tempat sampah (6 respons) mendominasi kendala di lapangan.
          </p>

          <div className="mt-6 space-y-3.5">
            {mainObstacles.map((item, idx) => (
              <div key={item.obstacle} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-bold text-eco-text">
                    {idx + 1}. {item.obstacle}
                  </span>
                  <span className="font-extrabold text-eco-forest shrink-0 ml-2">
                    {item.count} respons ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(6, (item.count / 9) * 100)}%`,
                      backgroundColor: idx === 0 ? '#14532D' : idx < 3 ? '#35874A' : '#65A84C',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 p-3.5 rounded-2xl bg-eco-soft/70 border border-eco-leaf/30 text-xs text-eco-forest">
          <strong>Insight Infrastruktur &amp; Edukasi:</strong> Sebanyak 19 dari 25 respons (76%) berkaitan dengan kondisi fasilitas fisik (label pudar, jarak jauh, atau tempat sampah penuh).
        </div>
      </div>
    </div>
  );
};
