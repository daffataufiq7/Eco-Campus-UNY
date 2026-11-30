import React from 'react';
import { Home, Search, Gamepad2, Compass } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/common/Button';

export const NotFound: React.FC = () => {
  return (
    <PageLayout pageTitle="404 Halaman Tidak Ditemukan">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-900/10 shadow-eco-card space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-eco-soft text-eco-forest flex items-center justify-center mx-auto border border-eco-leaf/30">
            <Compass className="w-8 h-8 text-eco-secondary" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-eco-secondary">
              Kesalahan Navigasi • 404
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-eco-forest">
              Halaman Tidak Ditemukan
            </h1>
            <p className="text-sm sm:text-base text-eco-muted max-w-md mx-auto leading-relaxed">
              Maaf, alamat halaman yang kamu tuju tidak tersedia. Jangan biarkan langkahmu tersesat seperti sampah yang salah tempat!
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              to="/"
              variant="primary"
              icon={<Home className="w-4 h-4" />}
              iconPosition="left"
            >
              Kembali ke Beranda
            </Button>
            <Button
              to="/edukasi"
              variant="outline"
              icon={<Search className="w-4 h-4" />}
              iconPosition="left"
            >
              Cari Sampah di EcoFind
            </Button>
            <Button
              to="/game"
              variant="outline"
              icon={<Gamepad2 className="w-4 h-4" />}
              iconPosition="left"
            >
              Mainkan Game
            </Button>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};
