export interface InstallationDocumentation {
  id: string;
  cardNumber: number;
  verifiedLocationName: string | null; // null if waiting for exact team verification
  locationPlaceholderTitle: string;
  installationDate: string | null; // Do not invent dates if not supplied
  activityDescription: string;
  photoPath: string;
  isPhotoAvailable: boolean; // Set to true once real photo is placed in public/assets/campaign/
  verificationNote: string;
}

export interface TimelinePhase {
  id: string;
  phaseNumber: number;
  title: string;
  status: 'completed' | 'in_progress' | 'planned';
  statusLabel: string;
  summary: string;
  verifiedActivities: {
    text: string;
    isConfirmed: boolean;
  }[];
}

export const INSTALLATION_DOCS: InstallationDocumentation[] = [
  {
    id: 'doc-1',
    cardNumber: 1,
    verifiedLocationName:
      'Papan Informasi Area Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI)',
    locationPlaceholderTitle:
      'Papan Informasi Area Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI)',
    installationDate: '23 November 2026',
    activityDescription:
      'Pemasangan poster kampanye cetak EcoCampus pada Papan Pengumuman Jurusan/Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI) untuk memberikan panduan visual pemilahan sampah bagi mahasiswa.',
    photoPath: '/assets/campaign/dokumentasi-1.jpg',
    isPhotoAvailable: true,
    verificationNote:
      'Dokumentasi terverifikasi: Papan Pengumuman Pendidikan Teknik Elektronika Informatika.',
  },
  {
    id: 'doc-2',
    cardNumber: 2,
    verifiedLocationName:
      'Papan Informasi Area Departemen Pendidikan Teknik Sipil dan Perencanaan (DPTSP)',
    locationPlaceholderTitle:
      'Papan Informasi Area Departemen Pendidikan Teknik Sipil dan Perencanaan (DPTSP)',
    installationDate: '23 November 2026',
    activityDescription:
      'Pemasangan poster kampanye cetak EcoCampus pada papan informasi area Departemen Pendidikan Teknik Sipil dan Perencanaan (DPTSP) sebagai pengingat kebiasaan Kenali, Pilah, dan Buang.',
    photoPath: '/assets/campaign/dokumentasi-2.jpg',
    isPhotoAvailable: true,
    verificationNote:
      'Dokumentasi terverifikasi: Papan Informasi Departemen Pendidikan Teknik Sipil dan Perencanaan (DPTSP).',
  },
  {
    id: 'doc-3',
    cardNumber: 3,
    verifiedLocationName: 'Papan Informasi Area Taman Media Fakultas Teknik UNY',
    locationPlaceholderTitle: 'Papan Informasi Area Taman Media Fakultas Teknik UNY',
    installationDate: '23 November 2026',
    activityDescription:
      'Pemasangan poster kampanye cetak EcoCampus pada papan informasi area Taman Media Fakultas Teknik UNY di lingkungan aktivitas diskusi mahasiswa.',
    photoPath: '/assets/campaign/dokumentasi-3.jpg',
    isPhotoAvailable: true,
    verificationNote:
      'Dokumentasi terverifikasi: Papan Informasi Area Taman Media Fakultas Teknik UNY.',
  },
  {
    id: 'doc-4',
    cardNumber: 4,
    verifiedLocationName: 'Papan Informasi Gedung RE — Lingkup DPTEI FT UNY',
    locationPlaceholderTitle: 'Papan Informasi Gedung RE — Lingkup DPTEI FT UNY',
    installationDate: '4 Desember 2026',
    activityDescription:
      'Pemasangan tambahan poster kampanye cetak EcoCampus (edisi QR Code) pada papan informasi Gedung RE di lingkup Departemen Pendidikan Teknik Elektronika dan Informatika (DPTEI).',
    photoPath: '/assets/campaign/dokumentasi-4.jpg',
    isPhotoAvailable: true,
    verificationNote:
      'Dokumentasi terverifikasi: Papan Informasi Gedung RE Lingkup DPTEI.',
  },
];

export const PROJECT_TIMELINE: TimelinePhase[] = [
  {
    id: 'phase-1',
    phaseNumber: 1,
    title: 'Perencanaan',
    status: 'completed',
    statusLabel: 'Terlaksana',
    summary:
      'Identifikasi masalah pengelolaan sampah di lingkungan kampus, penentuan titik observasi awal, dan penyusunan instrumen kuesioner.',
    verifiedActivities: [
      { text: 'Observasi awal kebiasaan pemilahan sampah di lingkungan kampus', isConfirmed: true },
      { text: 'Pelaksanaan survei awal (30 Oktober – 2 November 2026, 31 respons terkumpul)', isConfirmed: true },
    ],
  },
  {
    id: 'phase-2',
    phaseNumber: 2,
    title: 'Desain',
    status: 'completed',
    statusLabel: 'Terlaksana',
    summary:
      'Perancangan identitas visual kampanye EcoCampus, materi poster edukasi pemilahan sampah, dan konsep video singkat.',
    verifiedActivities: [
      { text: 'Perancangan desain poster edukasi EcoCampus', isConfirmed: true },
      { text: 'Pencetakan poster fisik untuk papan informasi kampus', isConfirmed: true },
      { text: 'Pembuatan video kampanye singkat pemilahan sampah', isConfirmed: true },
    ],
  },
  {
    id: 'phase-3',
    phaseNumber: 3,
    title: 'Implementasi',
    status: 'completed',
    statusLabel: 'Terlaksana',
    summary:
      'Pemasangan media kampanye fisik pada empat papan informasi kampus serta pengembangan platform edukasi digital interaktif.',
    verifiedActivities: [
      { text: 'Pemasangan poster pada 4 papan informasi kampus (DPTEI, DPTSP, Taman Media, dan Gedung RE DPTEI)', isConfirmed: true },
      { text: 'Pengembangan platform web interaktif EcoCampus & game Catch the Waste', isConfirmed: true },
    ],
  },
  {
    id: 'phase-4',
    phaseNumber: 4,
    title: 'Pemantauan dan Refleksi',
    status: 'completed',
    statusLabel: 'Terlaksana',
    summary:
      'Pemantauan media kampanye serta pelaksanaan survei evaluasi pasca-kegiatan (After Survey) dan perbandingan sebaran jawaban Before vs After.',
    verifiedActivities: [
      { text: 'Refleksi temuan survei awal dan keterbatasan metodologi', isConfirmed: true },
      { text: 'Pelaksanaan survei evaluasi pasca-kegiatan (1–3 Desember 2026, 37 respons valid)', isConfirmed: true },
    ],
  },
  {
    id: 'phase-5',
    phaseNumber: 5,
    title: 'Pameran dan Presentasi',
    status: 'in_progress',
    statusLabel: 'Siap Pameran Proyek',
    summary:
      'Penyajian hasil proyek pembelajaran berbasis SDGs melalui demonstrasi website, dashboard riset, dan mode cepat game arcade.',
    verifiedActivities: [
      { text: 'Penyediaan 3 level terbuka Catch the Waste & EcoCampus Photo Booth', isConfirmed: true },
      { text: 'Pelaksanaan presentasi akhir & publikasi berita kegiatan', isConfirmed: false },
    ],
  },
];

export const DRAFT_NEWS_ARTICLE = {
  statusBadge: 'Draft Berita Proyek',
  statusExplanation:
    'Artikel ini berstatus Draft Berita Proyek untuk dokumentasi akademik sampai publikasi resmi dikonfirmasi oleh tim.',
  title:
    'EcoCampus: Mahasiswa Teknologi Informasi UNY Dorong Budaya Pemilahan Sampah melalui Kampanye Edukatif',
  dateline: 'Yogyakarta — Fakultas Teknik UNY (2026)',
  author: 'Tim Kelompok 3 Teknologi Informasi UNY',
  paragraphs: [
    'Mahasiswa Program Studi Teknologi Informasi, Fakultas Teknik Universitas Negeri Yogyakarta, mengembangkan EcoCampus sebagai proyek pembelajaran berbasis Sustainable Development Goals.',
    'Kegiatan diawali melalui observasi dan kuesioner mengenai kebiasaan serta pengetahuan pemilahan sampah. Hasil survei menjadi dasar pengembangan media edukasi dan kampanye lingkungan.',
    'Kelompok telah menghasilkan poster edukasi yang dipasang pada empat papan informasi kampus serta video singkat mengenai pentingnya membuang dan memilah sampah dengan benar.',
    'EcoCampus dikembangkan lebih lanjut sebagai platform digital yang mengintegrasikan materi edukasi, hasil penelitian, dokumentasi kampanye, dan permainan interaktif Catch the Waste.',
    'Melalui kegiatan tersebut, kelompok berharap dapat mendukung pembiasaan pengelolaan sampah yang lebih bertanggung jawab di lingkungan kampus.',
  ],
};
