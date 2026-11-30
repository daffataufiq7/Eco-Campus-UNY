import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ExternalLink, GraduationCap, ShieldAlert } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-eco-forest text-white border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Description (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-eco-lime" />
              </div>
              <div>
                <span className="text-2xl font-extrabold tracking-tight block leading-none text-white">
                  {siteConfig.projectName}
                </span>
                <span className="text-xs font-semibold text-emerald-200 tracking-wide">
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm text-emerald-100/90 leading-relaxed max-w-md">
              <strong>{siteConfig.academicTitle}</strong> merupakan proyek pembelajaran berbasis Sustainable Development Goals yang dikembangkan oleh mahasiswa Program Studi {siteConfig.studyProgram}, {siteConfig.faculty}, {siteConfig.institution}.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#BF8B2E] text-white">
                SDG 12 • Konsumsi & Produksi Bertanggung Jawab
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#3F7E44] text-white">
                SDG 13 • Penanganan Perubahan Iklim
              </span>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-eco-lime">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2 text-sm text-emerald-100">
              <li>
                <Link to="/" className="hover:text-eco-lime transition-colors">
                  Home (Beranda)
                </Link>
              </li>
              <li>
                <Link to="/edukasi" className="hover:text-eco-lime transition-colors">
                  Edukasi & EcoFind
                </Link>
              </li>
              <li>
                <Link to="/data" className="hover:text-eco-lime transition-colors">
                  Data Riset (EcoInsights)
                </Link>
              </li>
              <li>
                <Link to="/game" className="hover:text-eco-lime transition-colors">
                  Game Catch the Waste
                </Link>
              </li>
              <li>
                <Link to="/kampanye" className="hover:text-eco-lime transition-colors">
                  Kampanye & Poster
                </Link>
              </li>
              <li>
                <Link to="/tentang" className="hover:text-eco-lime transition-colors">
                  Tentang Kelompok 3
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Academic & Survey Links (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-eco-lime">
              Identitas Akademik & Akses Survei
            </h3>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 text-xs sm:text-sm text-emerald-50">
              <div className="flex items-start gap-2.5">
                <GraduationCap className="w-5 h-5 text-eco-lime shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">
                    {siteConfig.teamName} — Program Studi {siteConfig.studyProgram}
                  </p>
                  <p className="text-emerald-200/90 text-xs mt-0.5">
                    {siteConfig.department} • {siteConfig.faculty} • {siteConfig.institution}
                  </p>
                  <p className="text-emerald-200/90 text-xs mt-1">
                    Mata Kuliah: <strong className="text-white">{siteConfig.course}</strong> ({siteConfig.year})
                  </p>
                  <p className="text-emerald-200/90 text-xs">
                    Dosen Pengampu: <strong className="text-white">{siteConfig.lecturer}</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.surveys.beforeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-eco-lime text-eco-forest hover:bg-[#72b512] transition-colors"
              >
                <span>Kuesioner Survei Awal (Before)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {siteConfig.surveys.afterUrl ? (
                <a
                  href={siteConfig.surveys.afterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white/15 text-white hover:bg-white/25 transition-colors"
                >
                  <span>Kuesioner Evaluasi (After)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-medium bg-white/5 text-emerald-200/80 border border-white/10">
                  Kuesioner evaluasi pasca-kegiatan belum tersedia
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Academic Disclaimer & Copyright */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-emerald-200/80">
          <div className="flex items-start sm:items-center gap-2 max-w-2xl">
            <ShieldAlert className="w-4 h-4 text-eco-lime shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Pernyataan Akademik:</strong> EcoCampus merupakan proyek akademik yang dikembangkan oleh mahasiswa ({siteConfig.teamName} TI UNY), bukan layanan operasional resmi institusi Universitas Negeri Yogyakarta.
            </span>
          </div>
          <div className="shrink-0 font-medium">
            © {siteConfig.year} {siteConfig.projectName} — {siteConfig.teamName} TI FT UNY.
          </div>
        </div>
      </div>
    </footer>
  );
};
