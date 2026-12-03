export interface CampaignVideoItem {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  src: string;
  description: string;
}

export interface SiteConfig {
  projectName: string;
  academicTitle: string;
  digitalProductName: string;
  tagline: string;
  mainSlogan: string;
  institution: string;
  institutionShort: string;
  faculty: string;
  department: string;
  studyProgram: string;
  teamName: string;
  course: string;
  lecturer: string;
  year: number;
  sdgs: {
    primary: {
      number: number;
      title: string;
      target: string;
      color: string;
      description: string;
    };
    secondary: {
      number: number;
      title: string;
      color: string;
      description: string;
    };
  };
  surveys: {
    beforeUrl: string;
    afterUrl: string | null; // null if not yet available
    surveyPeriod: string;
    afterSurveyPeriod: string;
  };
  assets: {
    posterImage: string;
    designShowcaseImage: string;
    campaignVideoLocal: string;
    campaignVideos: CampaignVideoItem[];
    homeSpotlightVideo: string;
    campaignVideoYoutubeUrl: string | null;
    videoThumbnail: string;
  };
  privacy: {
    showFullStudentIdsByDefault: boolean;
  };
  deployment: {
    productionUrl: string | null; // Set once deployed to generate QR code
  };
}

export const siteConfig: SiteConfig = {
  projectName: 'EcoCampus',
  academicTitle: 'EcoCampus: Gerakan Pemilahan Sampah Mahasiswa',
  digitalProductName: 'EcoCampus — Interactive Waste Education Platform',
  tagline: 'Kenali • Pilah • Buang',
  mainSlogan: 'Pilah Sampahmu, Jagalah Lingkungan Kampusmu.',
  institution: 'Universitas Negeri Yogyakarta (UNY)',
  institutionShort: 'UNY',
  faculty: 'Fakultas Teknik',
  department: 'Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI)',
  studyProgram: 'Teknologi Informasi',
  teamName: 'Kelompok 3',
  course: 'Pendidikan dan Pembangunan Berkelanjutan',
  lecturer: 'Dr. Dra. Umi Rochayati, M.T.',
  year: 2026,
  sdgs: {
    primary: {
      number: 12,
      title: 'Konsumsi dan Produksi yang Bertanggung Jawab',
      target: 'Target 12.5: Mengurangi produksi limbah melalui pencegahan, pengurangan, daur ulang, dan penggunaan kembali.',
      color: '#BF8B2E',
      description:
        'Mendorong kesadaran pemilahan sampah dari sumbernya di lingkungan kampus untuk mencegah pencampuran material dan mendukung pemanfaatan kembali.',
    },
    secondary: {
      number: 13,
      title: 'Penanganan Perubahan Iklim',
      color: '#3F7E44',
      description:
        'Inisiatif edukasi dan peningkatan kesadaran lingkungan melalui literasi pengelolaan sampah yang lebih bertanggung jawab di komunitas kampus.',
    },
  },
  surveys: {
    beforeUrl: 'https://forms.gle/Aub2oxuyTvAUwhLQ9',
    afterUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSeIOqs8xfdjiBYjTqDLFYWpY5TqCUUXkOiHW-yBPqPgNh4Y6g/viewform',
    surveyPeriod: '30 Oktober – 2 November 2026',
    afterSurveyPeriod: '1–3 Desember 2026',
  },
  assets: {
    posterImage: '/assets/campaign/poster-ecocampus.jpg',
    designShowcaseImage: '/assets/campaign/design-showcase.png',
    campaignVideoLocal: '/assets/campaign/video-kampanye-1.mp4',
    campaignVideos: [
      {
        id: 'video-1',
        number: 1,
        title: 'Video Edukasi EcoCampus — Bagian 1',
        subtitle: 'Pengenalan Gerakan Pemilahan Sampah Mahasiswa',
        duration: '00:54',
        src: '/assets/campaign/video-kampanye-1.mp4',
        description:
          'Video edukasi bagian pertama yang memperkenalkan pentingnya menjaga kebersihan lingkungan kampus serta mengajak mahasiswa mulai memilah sampah sejak dari sumbernya.',
      },
      {
        id: 'video-2',
        number: 2,
        title: 'Video Edukasi EcoCampus — Bagian 2',
        subtitle: 'Aksi Nyata & Praktik Pemilahan Sampah di Kampus',
        duration: '01:40',
        src: '/assets/campaign/video-kampanye-2.mp4',
        description:
          'Video edukasi bagian kedua yang menampilkan lanjutan kampanye pemilahan sampah dan langkah sederhana Kenali, Pilah, dan Buang di lingkungan kampus.',
      },
    ],
    campaignVideoYoutubeUrl: null, // Opsional: isi URL embed YouTube jika tersedia
    homeSpotlightVideo: '/assets/campaign/video-home-reel.mp4',
    videoThumbnail: '/assets/campaign/video-thumbnail.svg',
  },
  privacy: {
    showFullStudentIdsByDefault: false,
  },
  deployment: {
    productionUrl: 'https://eco-campus-uny.vercel.app/',
  },
};

export type WasteCategoryId = 'organic' | 'recyclable' | 'special' | 'residual';

export interface WasteCategoryMeta {
  id: WasteCategoryId;
  name: string;
  shortName: string;
  badgeText: string;
  color: string;
  bgLight: string;
  borderLight: string;
  textDark: string;
  description: string;
  handling: string;
  examples: string[];
  iconPath: string;
  binPath: string;
  keyboardKey: string;
  posterNote?: string;
}

export const WASTE_CATEGORIES: Record<WasteCategoryId, WasteCategoryMeta> = {
  organic: {
    id: 'organic',
    name: 'Sampah Alami / Organik',
    shortName: 'Alami / Organik',
    badgeText: 'Organik',
    color: '#35874A',
    bgLight: '#ECFDF3',
    borderLight: '#A7F3D0',
    textDark: '#14532D',
    description:
      'Sampah yang berasal dari bahan organik dan dapat terurai secara alami.',
    handling:
      'Pisahkan dari sampah nonorganik. Manfaatkan sebagai kompos apabila fasilitas pengolahan tersedia.',
    examples: [
      'Kulit pisang',
      'Kulit jeruk',
      'Sisa nasi',
      'Sisa sayuran',
      'Daun kering',
      'Ranting kecil',
      'Ampas teh',
    ],
    iconPath: '/assets/illustrations/organic-waste.svg',
    binPath: '/assets/game/bins/organic-bin.svg',
    keyboardKey: '1',
  },
  recyclable: {
    id: 'recyclable',
    name: 'Sampah Daur Ulang',
    shortName: 'Daur Ulang',
    badgeText: 'Daur Ulang',
    color: '#D8A01C',
    bgLight: '#FEF9C3',
    borderLight: '#FDE047',
    textDark: '#713F12',
    description:
      'Material yang berpotensi dimanfaatkan kembali atau didaur ulang apabila diterima fasilitas pengolahan.',
    handling:
      'Kosongkan isi, pisahkan material sesuai ketentuan, dan ikuti fasilitas penerimaan daur ulang.',
    examples: [
      'Botol plastik bersih',
      'Kardus bersih dan kering',
      'Kertas bersih',
      'Kaleng aluminium kosong',
      'Botol kaca utuh',
    ],
    iconPath: '/assets/illustrations/recyclable-waste.svg',
    binPath: '/assets/game/bins/recyclable-bin.svg',
    keyboardKey: '2',
  },
  special: {
    id: 'special',
    name: 'Sampah Khusus',
    shortName: 'Sampah Khusus',
    badgeText: 'Khusus',
    color: '#C44747',
    bgLight: '#FEE2E2',
    borderLight: '#FCA5A5',
    textDark: '#7F1D1D',
    description:
      'Sampah yang membutuhkan penanganan dan pengumpulan tersendiri karena karakteristik atau risiko tertentu.',
    handling:
      'Jangan mencampurkan dengan sampah biasa. Serahkan kepada fasilitas pengumpulan atau pengelola yang sesuai.',
    examples: [
      'Baterai bekas',
      'Lampu fluoresen',
      'Limbah elektronik',
      'Perangkat elektronik rusak',
    ],
    iconPath: '/assets/illustrations/special-waste.svg',
    binPath: '/assets/game/bins/special-bin.svg',
    keyboardKey: '3',
  },
  residual: {
    id: 'residual',
    name: 'Sampah Residu',
    shortName: 'Sampah Residu',
    badgeText: 'Residu',
    color: '#64727B',
    bgLight: '#F1F5F9',
    borderLight: '#CBD5E1',
    textDark: '#334155',
    description:
      'Sampah yang sulit dimanfaatkan atau didaur ulang melalui fasilitas yang tersedia.',
    handling:
      'Ikuti petunjuk pengelolaan sampah residu yang tersedia.',
    examples: [
      'Tisu kotor',
      'Kemasan multilapis yang tidak diterima pengolah',
      'Popok sekali pakai',
      'Material terkontaminasi yang tidak dapat diproses oleh fasilitas setempat',
    ],
    iconPath: '/assets/illustrations/residual-waste.svg',
    binPath: '/assets/game/bins/residual-bin.svg',
    keyboardKey: '4',
    posterNote:
      'Perluasan Edukasi: Kategori Sampah Residu ditambahkan pada platform digital ini sebagai pelengkap edukasi dari 3 kategori utama pada poster kampanye awal.',
  },
};

export const WASTE_CATEGORY_LIST: WasteCategoryMeta[] = [
  WASTE_CATEGORIES.organic,
  WASTE_CATEGORIES.recyclable,
  WASTE_CATEGORIES.special,
  WASTE_CATEGORIES.residual,
];
