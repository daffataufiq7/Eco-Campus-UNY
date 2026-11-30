export interface SurveyBeforeData {
  context: {
    surveyPeriod: string;
    totalSubmittedResponses: number;
    selectedLocationResponses: number;
    uniqueIndividualsInSelected: number;
    hasRepeatedSubmissions: boolean;
    includesTeamMembers: boolean;
    scopeNote: string;
    denominatorClarification: string;
  };
  headlineMetrics: {
    id: string;
    value: string | number;
    label: string;
    denominatorNote: string;
  }[];
  projectLocations: {
    location: string;
    count: number;
    percentageOfSelected: number;
  }[];
  sortingHabits: {
    category: 'Selalu' | 'Sering' | 'Kadang-kadang' | 'Jarang' | 'Tidak pernah';
    count: number;
    percentage: number;
    color: string;
  }[];
  sortingHabitSummary: {
    frequentlyOrAlwaysCount: number;
    frequentlyOrAlwaysPercentage: number;
    totalSelected: number;
    explanation: string;
  };
  disposalHabits: {
    category: 'Selalu' | 'Sering' | 'Kadang-kadang' | 'Jarang' | 'Tidak pernah';
    count: number;
    percentage: number;
    color: string;
  }[];
  disposalHabitSummary: {
    frequentlyOrAlwaysCount: number;
    frequentlyOrAlwaysPercentage: number;
    totalSelected: number;
    comparisonNote: string;
  };
  mainObstacles: {
    obstacle: string;
    count: number;
    percentage: number;
  }[];
  improvementPriorities: {
    priority: string;
    count: number;
    percentageOfSelected: number;
  }[];
  knowledgeResults: {
    questionsCount: number;
    selectedSubmissions: number;
    totalAnswers: number;
    correctAnswers: number;
    overallPercentage: number;
    scopeExplanation: string;
    breakdown: {
      item: string;
      correct: number;
      total: number;
      percentage: number;
    }[];
  };
  educationInterest: {
    level: string;
    count: number;
    percentage: number;
    color: string;
  }[];
  conclusions: {
    number: number;
    title: string;
    description: string;
  }[];
  methodologyAndLimitations: {
    title: string;
    detail: string;
  }[];
}

export const SURVEY_BEFORE_DATA: SurveyBeforeData = {
  context: {
    surveyPeriod: '30 Oktober – 2 November 2026',
    totalSubmittedResponses: 31,
    selectedLocationResponses: 25,
    uniqueIndividualsInSelected: 21,
    hasRepeatedSubmissions: true,
    includesTeamMembers: true,
    scopeNote:
      'Hasil survei ini bersifat eksploratif pada titik proyek dan tidak dimaksudkan untuk digeneralisasikan sebagai representasi seluruh mahasiswa UNY.',
    denominatorClarification:
      'Dari 31 respons formulir yang terkumpul, 25 respons berada pada titik lokasi proyek yang dianalisis lebih lanjut (mencakup 21 individu unik karena adanya pengisian berulang).',
  },
  headlineMetrics: [
    {
      id: 'total-responses',
      value: 31,
      label: 'Respons Terkumpul',
      denominatorNote: 'Total pengisian kuesioner masuk (termasuk pengisian berulang)',
    },
    {
      id: 'selected-responses',
      value: 25,
      label: 'Respons pada Titik Proyek',
      denominatorNote: 'Basis analisis grafik (mencakup 21 individu unik)',
    },
    {
      id: 'knowledge-score',
      value: '99%',
      label: 'Jawaban Pengetahuan Benar',
      denominatorNote: '99 dari 100 total jawaban (4 soal dasar × 25 respons)',
    },
    {
      id: 'sorting-habit',
      value: '44%',
      label: 'Sering atau Selalu Memilah',
      denominatorNote: '11 dari 25 respons terpilih (3 Selalu + 8 Sering)',
    },
  ],
  projectLocations: [
    {
      location: 'Taman Media DPTEI',
      count: 18,
      percentageOfSelected: 72,
    },
    {
      location: 'Kantin Jawara',
      count: 14,
      percentageOfSelected: 56,
    },
    {
      location: 'Sekitar Gedung LPTK',
      count: 10,
      percentageOfSelected: 40,
    },
  ],
  sortingHabits: [
    { category: 'Selalu', count: 3, percentage: 12, color: '#14532D' },
    { category: 'Sering', count: 8, percentage: 32, color: '#35874A' },
    { category: 'Kadang-kadang', count: 7, percentage: 28, color: '#D8A01C' },
    { category: 'Jarang', count: 3, percentage: 12, color: '#E07A3C' },
    { category: 'Tidak pernah', count: 4, percentage: 16, color: '#C44747' },
  ],
  sortingHabitSummary: {
    frequentlyOrAlwaysCount: 11,
    frequentlyOrAlwaysPercentage: 44,
    totalSelected: 25,
    explanation:
      'Sebanyak 44% (11 dari 25 respons) melaporkan sering atau selalu memilah sampah, sedangkan 56% lainnya masih kadang-kadang, jarang, atau belum pernah memilah sampah.',
  },
  disposalHabits: [
    { category: 'Selalu', count: 11, percentage: 44, color: '#14532D' },
    { category: 'Sering', count: 10, percentage: 40, color: '#35874A' },
    { category: 'Kadang-kadang', count: 4, percentage: 16, color: '#D8A01C' },
    { category: 'Jarang', count: 0, percentage: 0, color: '#E07A3C' },
    { category: 'Tidak pernah', count: 0, percentage: 0, color: '#C44747' },
  ],
  disposalHabitSummary: {
    frequentlyOrAlwaysCount: 21,
    frequentlyOrAlwaysPercentage: 84,
    totalSelected: 25,
    comparisonNote:
      '84% (21 dari 25 respons) melaporkan sering atau selalu membuang sampah ke tempat sampah yang tersedia, namun baru 44% (11 dari 25 respons) yang sering atau selalu memilahnya sesuai kategori. Keduanya merupakan kebiasaan yang dilaporkan sendiri (self-reported).',
  },
  mainObstacles: [
    {
      obstacle: 'Label kurang jelas atau pudar',
      count: 9,
      percentage: 36,
    },
    {
      obstacle: 'Tempat sampah sulit ditemukan atau terlalu jauh',
      count: 6,
      percentage: 24,
    },
    {
      obstacle: 'Tempat sampah sudah penuh',
      count: 4,
      percentage: 16,
    },
    {
      obstacle: 'Terburu-buru atau tidak sempat memilah',
      count: 3,
      percentage: 12,
    },
    {
      obstacle: 'Tidak mengetahui perbedaan jenis sampah',
      count: 2,
      percentage: 8,
    },
    {
      obstacle: 'Tidak mengalami kendala',
      count: 1,
      percentage: 4,
    },
  ],
  improvementPriorities: [
    {
      priority: 'Menambah tempat sampah',
      count: 18,
      percentageOfSelected: 72,
    },
    {
      priority: 'Memperjelas atau mengganti label',
      count: 15,
      percentageOfSelected: 60,
    },
    {
      priority: 'Membuat poster atau infografis',
      count: 13,
      percentageOfSelected: 52,
    },
    {
      priority: 'Memberikan edukasi jenis sampah',
      count: 11,
      percentageOfSelected: 44,
    },
    {
      priority: 'Meningkatkan kebersihan dan pengawasan',
      count: 10,
      percentageOfSelected: 40,
    },
  ],
  knowledgeResults: {
    questionsCount: 4,
    selectedSubmissions: 25,
    totalAnswers: 100,
    correctAnswers: 99,
    overallPercentage: 99,
    scopeExplanation:
      'Kuesioner awal mengukur identifikasi dasar sampah organik dan nonorganik pada 4 contoh umum. Skor 99% menunjukkan pengetahuan identifikasi dasar sudah tinggi, namun belum merepresentasikan penguasaan penuh pengelolaan sampah praktis (seperti pemisahan residu berlapis atau penanganan e-waste).',
    breakdown: [
      { item: 'Sisa makanan', correct: 25, total: 25, percentage: 100 },
      { item: 'Botol plastik', correct: 25, total: 25, percentage: 100 },
      { item: 'Daun kering', correct: 24, total: 25, percentage: 96 },
      { item: 'Bungkus makanan ringan', correct: 25, total: 25, percentage: 100 },
    ],
  },
  educationInterest: [
    { level: 'Sangat tertarik', count: 3, percentage: 12, color: '#14532D' },
    { level: 'Tertarik', count: 10, percentage: 40, color: '#35874A' },
    { level: 'Netral', count: 8, percentage: 32, color: '#D8A01C' },
    { level: 'Tidak tertarik', count: 1, percentage: 4, color: '#E07A3C' },
    { level: 'Sangat tidak tertarik', count: 3, percentage: 12, color: '#C44747' },
  ],
  conclusions: [
    {
      number: 1,
      title: 'Pengetahuan Identifikasi Dasar Sudah Tinggi',
      description:
        'Pengetahuan dasar identifikasi jenis sampah sudah tinggi pada respons yang dianalisis (99% jawaban benar dari 100 butir jawaban dasar).',
    },
    {
      number: 2,
      title: 'Kesenjangan antara Membuang dan Memilah Sampah',
      description:
        'Kebiasaan memilah sampah (44% sering/selalu) belum sekonsisten kebiasaan membuang sampah pada tempat sampah yang tersedia (84% sering/selalu).',
    },
    {
      number: 3,
      title: 'Kendala Fasilitas dan Kejelasan Label',
      description:
        'Keterbatasan fasilitas dan label tempat sampah yang kurang jelas atau pudar merupakan kendala utama yang paling banyak dilaporkan responden.',
    },
    {
      number: 4,
      title: 'Peran Media Kampanye dan Infrastruktur',
      description:
        'Media kampanye dan edukasi digital dapat mendukung literasi serta pengingat visual, tetapi tidak dapat secara tunggal menyelesaikan seluruh permasalahan infrastruktur fisik.',
    },
    {
      number: 5,
      title: 'Perlunya Evaluasi Pasca-Intervensi',
      description:
        'Evaluasi lanjutan yang terstruktur diperlukan untuk mengukur dampak aktual dari intervensi poster, video, dan platform digital EcoCampus.',
    },
  ],
  methodologyAndLimitations: [
    {
      title: 'Pengambilan Sampel Non-Acak (Exploratory Convenience Sampling)',
      detail:
        'Pengumpulan data dilakukan melalui kuesioner daring yang disebarkan pada periode 30 Oktober – 2 November 2026, sehingga sampel tidak dipilih secara acak dari populasi mahasiswa.',
    },
    {
      title: 'Pengisian Berulang (Repeated Submissions)',
      detail:
        'Terdapat 31 pengisian formulir secara keseluruhan. Pada 25 respons yang berfokus di titik lokasi proyek, teridentifikasi 21 individu unik karena adanya responden yang mengisi lebih dari satu kali.',
    },
    {
      title: 'Partisipasi Anggota Kelompok & Responden Lintas Kategori',
      detail:
        'Sebagian pengisian mencakup partisipasi anggota tim pengembang sendiri, beberapa responden dari luar departemen DPTEI, serta responden yang bukan mahasiswa aktif UNY.',
    },
    {
      title: 'Perilaku yang Dilaporkan Sendiri (Self-Reported Behavior)',
      detail:
        'Data kebiasaan membuang dan memilah sampah didasarkan pada pengakuan responden dalam kuesioner, bukan hasil observasi perilaku tersembunyi secara langsung.',
    },
    {
      title: 'Cakupan Pertanyaan Pengetahuan Dasar',
      detail:
        'Empat butir pertanyaan pengetahuan berfokus pada pembedaan dasar organik vs nonorganik, sehingga skor tinggi tidak otomatis mencerminkan pemahaman teknis mengenai sampah residu atau limbah khusus.',
    },
    {
      title: 'Keterbatasan Generalisasi & Kemudahan Pembaruan Data',
      detail:
        'Data disajikan secara agregat tanpa menampilkan nama atau NIM responden demi menjaga privasi. Struktur data aplikasi dirancang terpusat di src/data/surveyBefore.ts agar tim dapat memperbarui angka dengan dataset yang telah dide-duplikasi penuh sebelum publikasi resmi.',
    },
  ],
};
