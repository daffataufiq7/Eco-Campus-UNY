import React from 'react';
import { Eye, Layers, Trash2 } from 'lucide-react';

export const WasteSortingSteps: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Kenali',
      description: 'Perhatikan jenis sampah yang kamu hasilkan.',
      detail:
        'Periksa apakah sampah tersebut berasal dari sisa organik, kemasan bersih yang dapat didaur ulang, limbah khusus/elektronik, atau residu yang terkontaminasi.',
      icon: <Eye className="w-6 h-6" />,
    },
    {
      number: '02',
      title: 'Pilah',
      description: 'Pisahkan sampah berdasarkan kategorinya.',
      detail:
        'Kosongkan sisa cairan pada botol minuman, lipat kardus agar ringkas, dan jangan mencampur sisa makanan basah dengan kertas atau plastik bersih.',
      icon: <Layers className="w-6 h-6" />,
    },
    {
      number: '03',
      title: 'Buang',
      description: 'Masukkan ke tempat sampah yang sesuai dengan petunjuk di lokasi.',
      detail:
        'Baca label pada tempat sampah yang tersedia di gedung atau taman kampus, lalu masukkan sampah ke wadah yang sesuai.',
      icon: <Trash2 className="w-6 h-6" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {steps.map((step) => (
        <div
          key={step.number}
          className="bg-white rounded-3xl p-6 sm:p-7 border border-emerald-900/10 shadow-eco-card relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="w-12 h-12 rounded-2xl bg-eco-forest text-eco-lime flex items-center justify-center shadow-sm">
              {step.icon}
            </div>
            <span className="text-3xl font-extrabold text-eco-leaf/30">
              Langkah {step.number}
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-eco-forest">{step.title}</h3>
          <p className="text-sm font-bold text-eco-secondary mt-1">
            {step.description}
          </p>
          <p className="text-xs sm:text-sm text-eco-muted mt-2.5 leading-relaxed">
            {step.detail}
          </p>
        </div>
      ))}
    </div>
  );
};
