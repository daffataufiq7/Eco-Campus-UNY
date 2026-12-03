export interface SurveyAfterDistributionItem {
  category: string;
  count: number;
  percentage: number;
  color: string;
}

export interface BeforeAfterIndicatorItem {
  id: string;
  indicator: string;
  shortLabel: string;
  beforeCountText: string;
  beforePercentage: number;
  afterCountText: string;
  afterPercentage: number;
  deltaPoints: number;
  deltaText: string;
  positiveDirection: 'up' | 'down';
  showInChart: boolean;
}

export interface SurveyAfterData {
  isAvailable: boolean;
  emptyStateMessage: string;
  comparisonIntegrityNote: string;
  lastUpdated: string;
  context: {
    surveyPeriod: string;
    totalResponses: number;
    projectLocationResponses: number;
    hasIdentityColumns: boolean;
    scopeNote: string;
    denominatorClarification: string;
  };
  metrics: {
    totalResponses: number;
    knowledgePercentage: number;
    knowledgeCorrectAnswers: number;
    knowledgeTotalAnswers: number;
    frequentlyOrAlwaysSortingCount: number;
    frequentlyOrAlwaysSortingPercentage: number;
    frequentlyOrAlwaysDisposingCount: number;
    frequentlyOrAlwaysDisposingPercentage: number;
    mediaHelpfulPercentage: number;
    mediaHelpfulCount: number;
  };
  projectLocations: {
    location: string;
    count: number;
    percentage: number;
  }[];
  sortingHabits: SurveyAfterDistributionItem[];
  sortingHabitSummary: {
    frequentlyOrAlwaysCount: number;
    frequentlyOrAlwaysPercentage: number;
    rarelyOrNeverCount: number;
    rarelyOrNeverPercentage: number;
    explanation: string;
  };
  disposalHabits: SurveyAfterDistributionItem[];
  disposalHabitSummary: {
    frequentlyOrAlwaysCount: number;
    frequentlyOrAlwaysPercentage: number;
    comparisonNote: string;
  };
  litterObservation: SurveyAfterDistributionItem[];
  litterObservationSummary: {
    oftenOrVeryOftenCount: number;
    oftenOrVeryOftenPercentage: number;
    note: string;
  };
  mainObstacles: {
    obstacle: string;
    count: number;
    percentage: number;
  }[];
  knowledgeResults: {
    questionsCount: number;
    totalAnswers: number;
    correctAnswers: number;
    overallPercentage: number;
    breakdown: {
      item: string;
      correct: number;
      total: number;
      percentage: number;
    }[];
  };
  mediaEvaluation: {
    posterSeen: SurveyAfterDistributionItem[];
    posterClarity: {
      easyOrVeryEasyCount: number;
      easyOrVeryEasyPercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
    websiteAndVideo: SurveyAfterDistributionItem[];
    materialHelpfulness: {
      helpfulOrVeryHelpfulCount: number;
      helpfulOrVeryHelpfulPercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
    mostHelpfulMedia: {
      media: string;
      count: number;
      percentage: number;
      color: string;
    }[];
    infoClarity: {
      easyOrVeryEasyCount: number;
      easyOrVeryEasyPercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
  };
  perceptionsAndBehavior: {
    moreAttentive: {
      moreOrMuchMoreCount: number;
      moreOrMuchMorePercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
    cleanerCondition: {
      cleanerOrMuchCleanerCount: number;
      cleanerOrMuchCleanerPercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
    studentAwareness: SurveyAfterDistributionItem[];
    posterReminder: {
      helpfulOrVeryHelpfulCount: number;
      helpfulOrVeryHelpfulPercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
    facilityAdequacy: SurveyAfterDistributionItem[];
    sortingIntention: {
      intendOrStronglyIntendCount: number;
      intendOrStronglyIntendPercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
    becomingAccustomed: SurveyAfterDistributionItem[];
    educationImportance: {
      importantOrVeryImportantCount: number;
      importantOrVeryImportantPercentage: number;
      breakdown: SurveyAfterDistributionItem[];
    };
  };
  suggestions: {
    respondentsGivingSuggestion: number;
    totalRespondents: number;
    items: {
      suggestion: string;
      count: number;
    }[];
  };
  beforeAfterComparison: BeforeAfterIndicatorItem[];
  comparisonInterpretation: {
    number: number;
    title: string;
    description: string;
    tone: 'positive' | 'caution' | 'neutral';
  }[];
  afterLimitations: {
    title: string;
    detail: string;
  }[];
}

/**
 * Dataset agregat terverifikasi Survei Evaluasi Pasca-Kegiatan (Survei After) EcoCampus.
 * Sumber: Rekap Kuesioner Evaluasi EcoCampus (1–3 Desember 2026, N = 37 respons).
 * Tidak memuat data mentah individu (nama/NIM) demi menjaga privasi responden.
 */
export const SURVEY_AFTER_DATA: SurveyAfterData = {
  isAvailable: true,
  emptyStateMessage: 'Data evaluasi pasca-kegiatan telah tersedia.',
  comparisonIntegrityNote:
    'Perbandingan Before (N = 25) dan After (N = 37) merupakan perbandingan sebaran jawaban kelompok (unmatched respondents) berbasis laporan diri (self-reported), bukan pelacakan individu yang sama secara berpasangan.',
  lastUpdated: '3 Desember 2026',
  context: {
    surveyPeriod: '1–3 Desember 2026',
    totalResponses: 37,
    projectLocationResponses: 37,
    hasIdentityColumns: false,
    scopeNote:
      'Seluruh 37 responden memilih minimal satu lokasi proyek (Taman Media DPTEI, Kantin Jawara, atau Sekitar Gedung LPTK). Rekap evaluasi tidak memuat kolom identitas sehingga tumpang tindih dengan responden survei awal tidak dapat dipastikan.',
    denominatorClarification:
      'Basis analisis Survei After adalah 37 respons valid (100% beraktivitas di lokasi proyek). Responden diarahkan terlebih dahulu untuk melihat materi website/video sebelum mengisi evaluasi.',
  },
  metrics: {
    totalResponses: 37,
    knowledgePercentage: 100,
    knowledgeCorrectAnswers: 148,
    knowledgeTotalAnswers: 148,
    frequentlyOrAlwaysSortingCount: 30,
    frequentlyOrAlwaysSortingPercentage: 81,
    frequentlyOrAlwaysDisposingCount: 35,
    frequentlyOrAlwaysDisposingPercentage: 95,
    mediaHelpfulPercentage: 95,
    mediaHelpfulCount: 35,
  },
  projectLocations: [
    {
      location: 'Taman Media DPTEI',
      count: 26,
      percentage: 70,
    },
    {
      location: 'Kantin Jawara',
      count: 23,
      percentage: 62,
    },
    {
      location: 'Sekitar Gedung LPTK',
      count: 11,
      percentage: 30,
    },
  ],
  sortingHabits: [
    { category: 'Selalu', count: 15, percentage: 41, color: '#14532D' },
    { category: 'Sering', count: 15, percentage: 41, color: '#35874A' },
    { category: 'Kadang-kadang', count: 6, percentage: 16, color: '#D8A01C' },
    { category: 'Jarang', count: 1, percentage: 3, color: '#E07A3C' },
    { category: 'Tidak pernah', count: 0, percentage: 0, color: '#C44747' },
  ],
  sortingHabitSummary: {
    frequentlyOrAlwaysCount: 30,
    frequentlyOrAlwaysPercentage: 81,
    rarelyOrNeverCount: 1,
    rarelyOrNeverPercentage: 3,
    explanation:
      'Sebanyak 81% (30 dari 37 respons: 15 Selalu + 15 Sering) melaporkan sering atau selalu memilah sampah. Persentase ini melampaui target indikatif laporan diri sebesar 60%, sementara kelompok jarang/tidak pernah tersisa 3% (1/37).',
  },
  disposalHabits: [
    { category: 'Selalu', count: 22, percentage: 59, color: '#14532D' },
    { category: 'Sering', count: 13, percentage: 35, color: '#35874A' },
    { category: 'Kadang-kadang', count: 2, percentage: 5, color: '#D8A01C' },
    { category: 'Jarang', count: 0, percentage: 0, color: '#E07A3C' },
    { category: 'Tidak pernah', count: 0, percentage: 0, color: '#C44747' },
  ],
  disposalHabitSummary: {
    frequentlyOrAlwaysCount: 35,
    frequentlyOrAlwaysPercentage: 95,
    comparisonNote:
      '95% (35 dari 37 respons) melaporkan sering atau selalu membuang sampah pada tempatnya, dan 81% (30 dari 37 respons) melaporkan sering atau selalu memilahnya sesuai kategori.',
  },
  litterObservation: [
    { category: 'Sangat sering', count: 2, percentage: 5, color: '#C44747' },
    { category: 'Sering', count: 6, percentage: 16, color: '#E07A3C' },
    { category: 'Kadang-kadang', count: 16, percentage: 43, color: '#D8A01C' },
    { category: 'Jarang', count: 11, percentage: 30, color: '#35874A' },
    { category: 'Tidak pernah', count: 2, percentage: 5, color: '#14532D' },
  ],
  litterObservationSummary: {
    oftenOrVeryOftenCount: 8,
    oftenOrVeryOftenPercentage: 22,
    note: '22% (8/37) masih sering atau sangat sering melihat sampah berserakan di area proyek, sementara 43% (16/37) menjawab kadang-kadang dan 35% (13/37) menjawab jarang atau tidak pernah.',
  },
  mainObstacles: [
    {
      obstacle: 'Label kurang jelas atau pudar',
      count: 10,
      percentage: 27,
    },
    {
      obstacle: 'Tempat sampah sulit ditemukan atau terlalu jauh',
      count: 8,
      percentage: 22,
    },
    {
      obstacle: 'Tempat sampah sudah penuh',
      count: 7,
      percentage: 19,
    },
    {
      obstacle: 'Tidak mengalami kendala',
      count: 7,
      percentage: 19,
    },
    {
      obstacle: 'Terburu-buru atau tidak sempat memilah',
      count: 5,
      percentage: 14,
    },
    {
      obstacle: 'Tidak mengetahui perbedaan jenis sampah',
      count: 0,
      percentage: 0,
    },
  ],
  knowledgeResults: {
    questionsCount: 4,
    totalAnswers: 148,
    correctAnswers: 148,
    overallPercentage: 100,
    breakdown: [
      { item: 'Sisa makanan', correct: 37, total: 37, percentage: 100 },
      { item: 'Botol plastik', correct: 37, total: 37, percentage: 100 },
      { item: 'Daun kering', correct: 37, total: 37, percentage: 100 },
      { item: 'Bungkus makanan ringan', correct: 37, total: 37, percentage: 100 },
    ],
  },
  mediaEvaluation: {
    posterSeen: [
      { category: 'Melihat & membaca poster', count: 31, percentage: 84, color: '#14532D' },
      { category: 'Melihat, tidak membaca', count: 3, percentage: 8, color: '#D8A01C' },
      { category: 'Tidak pernah melihat', count: 3, percentage: 8, color: '#94A3B8' },
    ],
    posterClarity: {
      easyOrVeryEasyCount: 35,
      easyOrVeryEasyPercentage: 95,
      breakdown: [
        { category: 'Sangat mudah', count: 22, percentage: 59, color: '#14532D' },
        { category: 'Mudah', count: 13, percentage: 35, color: '#35874A' },
        { category: 'Cukup mudah', count: 2, percentage: 5, color: '#D8A01C' },
      ],
    },
    websiteAndVideo: [
      { category: 'Mengunjungi & selesai menonton', count: 35, percentage: 95, color: '#14532D' },
      { category: 'Mengunjungi, belum selesai', count: 2, percentage: 5, color: '#D8A01C' },
    ],
    materialHelpfulness: {
      helpfulOrVeryHelpfulCount: 35,
      helpfulOrVeryHelpfulPercentage: 95,
      breakdown: [
        { category: 'Sangat membantu', count: 23, percentage: 62, color: '#14532D' },
        { category: 'Membantu', count: 12, percentage: 32, color: '#35874A' },
        { category: 'Cukup membantu', count: 2, percentage: 5, color: '#D8A01C' },
      ],
    },
    mostHelpfulMedia: [
      { media: 'Semua media sama-sama membantu', count: 19, percentage: 51, color: '#14532D' },
      { media: 'Poster edukasi', count: 8, percentage: 22, color: '#35874A' },
      { media: 'Video edukasi', count: 6, percentage: 16, color: '#65A84C' },
      { media: 'Website EcoCampus', count: 4, percentage: 11, color: '#84CC16' },
    ],
    infoClarity: {
      easyOrVeryEasyCount: 34,
      easyOrVeryEasyPercentage: 92,
      breakdown: [
        { category: 'Sangat mudah', count: 19, percentage: 51, color: '#14532D' },
        { category: 'Mudah', count: 15, percentage: 41, color: '#35874A' },
        { category: 'Cukup mudah', count: 3, percentage: 8, color: '#D8A01C' },
      ],
    },
  },
  perceptionsAndBehavior: {
    moreAttentive: {
      moreOrMuchMoreCount: 34,
      moreOrMuchMorePercentage: 92,
      breakdown: [
        { category: 'Sangat lebih memperhatikan', count: 20, percentage: 54, color: '#14532D' },
        { category: 'Lebih memperhatikan', count: 14, percentage: 38, color: '#35874A' },
        { category: 'Cukup memperhatikan', count: 3, percentage: 8, color: '#D8A01C' },
      ],
    },
    cleanerCondition: {
      cleanerOrMuchCleanerCount: 29,
      cleanerOrMuchCleanerPercentage: 78,
      breakdown: [
        { category: 'Jauh lebih bersih', count: 8, percentage: 22, color: '#14532D' },
        { category: 'Lebih bersih', count: 21, percentage: 57, color: '#35874A' },
        { category: 'Tidak ada perubahan', count: 8, percentage: 22, color: '#94A3B8' },
      ],
    },
    studentAwareness: [
      { category: 'Terlihat meningkat', count: 25, percentage: 68, color: '#14532D' },
      { category: 'Cukup terlihat', count: 12, percentage: 32, color: '#65A84C' },
    ],
    posterReminder: {
      helpfulOrVeryHelpfulCount: 34,
      helpfulOrVeryHelpfulPercentage: 92,
      breakdown: [
        { category: 'Sangat membantu', count: 20, percentage: 54, color: '#14532D' },
        { category: 'Membantu', count: 14, percentage: 38, color: '#35874A' },
        { category: 'Cukup membantu', count: 3, percentage: 8, color: '#D8A01C' },
      ],
    },
    facilityAdequacy: [
      { category: 'Sangat memadai', count: 6, percentage: 16, color: '#14532D' },
      { category: 'Memadai', count: 12, percentage: 32, color: '#35874A' },
      { category: 'Cukup memadai', count: 19, percentage: 51, color: '#D8A01C' },
    ],
    sortingIntention: {
      intendOrStronglyIntendCount: 35,
      intendOrStronglyIntendPercentage: 95,
      breakdown: [
        { category: 'Sangat berniat', count: 24, percentage: 65, color: '#14532D' },
        { category: 'Berniat', count: 11, percentage: 30, color: '#35874A' },
        { category: 'Cukup berniat', count: 2, percentage: 5, color: '#D8A01C' },
      ],
    },
    becomingAccustomed: [
      { category: 'Ya, jauh lebih terbiasa', count: 15, percentage: 41, color: '#14532D' },
      { category: 'Ya, lebih terbiasa', count: 16, percentage: 43, color: '#35874A' },
      { category: 'Sudah terbiasa sebelumnya', count: 6, percentage: 16, color: '#65A84C' },
    ],
    educationImportance: {
      importantOrVeryImportantCount: 36,
      importantOrVeryImportantPercentage: 97,
      breakdown: [
        { category: 'Sangat penting', count: 26, percentage: 70, color: '#14532D' },
        { category: 'Penting', count: 10, percentage: 27, color: '#35874A' },
        { category: 'Cukup penting', count: 1, percentage: 3, color: '#D8A01C' },
      ],
    },
  },
  suggestions: {
    respondentsGivingSuggestion: 33,
    totalRespondents: 37,
    items: [
      { suggestion: 'Memperjelas label kategori sampah', count: 8 },
      { suggestion: 'Menambah tempat sampah terpilah', count: 8 },
      { suggestion: 'Melanjutkan edukasi secara rutin', count: 7 },
      { suggestion: 'Memperbarui materi website secara berkala', count: 5 },
      { suggestion: 'Menjaga kebersihan & mengangkut sampah rutin', count: 5 },
    ],
  },
  beforeAfterComparison: [
    {
      id: 'knowledge',
      indicator: 'Jawaban benar 4 soal pengetahuan jenis sampah',
      shortLabel: 'Pengetahuan dasar (4 soal)',
      beforeCountText: '99/100',
      beforePercentage: 99,
      afterCountText: '148/148',
      afterPercentage: 100,
      deltaPoints: 1,
      deltaText: '+1 poin persen',
      positiveDirection: 'up',
      showInChart: false,
    },
    {
      id: 'sorting-often-always',
      indicator: 'Sering atau selalu memilah sampah',
      shortLabel: 'Sering/selalu memilah',
      beforeCountText: '11/25',
      beforePercentage: 44,
      afterCountText: '30/37',
      afterPercentage: 81,
      deltaPoints: 37,
      deltaText: '+37 poin persen',
      positiveDirection: 'up',
      showInChart: true,
    },
    {
      id: 'sorting-always',
      indicator: 'Selalu memilah sampah',
      shortLabel: 'Selalu memilah',
      beforeCountText: '3/25',
      beforePercentage: 12,
      afterCountText: '15/37',
      afterPercentage: 41,
      deltaPoints: 29,
      deltaText: '+29 poin persen',
      positiveDirection: 'up',
      showInChart: false,
    },
    {
      id: 'sorting-rarely-never',
      indicator: 'Jarang atau tidak pernah memilah sampah',
      shortLabel: 'Jarang/tidak pernah memilah',
      beforeCountText: '7/25',
      beforePercentage: 28,
      afterCountText: '1/37',
      afterPercentage: 3,
      deltaPoints: -25,
      deltaText: '−25 poin persen',
      positiveDirection: 'down',
      showInChart: true,
    },
    {
      id: 'disposal-often-always',
      indicator: 'Sering atau selalu membuang ke tempat sampah',
      shortLabel: 'Sering/selalu membuang benar',
      beforeCountText: '21/25',
      beforePercentage: 84,
      afterCountText: '35/37',
      afterPercentage: 95,
      deltaPoints: 11,
      deltaText: '+11 poin persen',
      positiveDirection: 'up',
      showInChart: true,
    },
    {
      id: 'litter-often',
      indicator: 'Sering atau sangat sering melihat sampah berserakan',
      shortLabel: 'Sering melihat sampah berserakan',
      beforeCountText: '7/25',
      beforePercentage: 28,
      afterCountText: '8/37',
      afterPercentage: 22,
      deltaPoints: -6,
      deltaText: '−6 poin persen',
      positiveDirection: 'down',
      showInChart: true,
    },
    {
      id: 'obstacle-label',
      indicator: 'Kendala utama: label kurang jelas atau pudar',
      shortLabel: 'Kendala: label pudar',
      beforeCountText: '9/25',
      beforePercentage: 36,
      afterCountText: '10/37',
      afterPercentage: 27,
      deltaPoints: -9,
      deltaText: '−9 poin persen',
      positiveDirection: 'down',
      showInChart: true,
    },
    {
      id: 'obstacle-far',
      indicator: 'Kendala utama: tempat sampah sulit ditemukan / terlalu jauh',
      shortLabel: 'Kendala: tempat sampah jauh',
      beforeCountText: '6/25',
      beforePercentage: 24,
      afterCountText: '8/37',
      afterPercentage: 22,
      deltaPoints: -2,
      deltaText: '−2 poin persen',
      positiveDirection: 'down',
      showInChart: true,
    },
    {
      id: 'obstacle-full',
      indicator: 'Kendala utama: tempat sampah sudah penuh',
      shortLabel: 'Kendala: tempat sampah penuh',
      beforeCountText: '4/25',
      beforePercentage: 16,
      afterCountText: '7/37',
      afterPercentage: 19,
      deltaPoints: 3,
      deltaText: '+3 poin persen',
      positiveDirection: 'down',
      showInChart: true,
    },
    {
      id: 'obstacle-none',
      indicator: 'Melaporkan tidak mengalami kendala memilah',
      shortLabel: 'Tidak mengalami kendala',
      beforeCountText: '1/25',
      beforePercentage: 4,
      afterCountText: '7/37',
      afterPercentage: 19,
      deltaPoints: 15,
      deltaText: '+15 poin persen',
      positiveDirection: 'up',
      showInChart: false,
    },
  ],
  comparisonInterpretation: [
    {
      number: 1,
      title: 'Peningkatan Dilaporkan pada Kebiasaan Memilah (+37 Poin Persen)',
      description:
        'Proporsi responden yang melaporkan sering/selalu memilah naik dari 44% (11/25) menjadi 81% (30/37), sedangkan kelompok jarang/tidak pernah turun dari 28% menjadi 3%. Angka ini melampaui target laporan diri 60%.',
      tone: 'positive',
    },
    {
      number: 2,
      title: 'Media Terpadu Dinilai Paling Membantu (51%)',
      description:
        'Sebanyak 95% responden menilai poster mudah dipahami dan materi website/video membantu, dengan 51% (19/37) menyatakan kombinasi seluruh media (poster, video, dan website) sama-sama membantu.',
      tone: 'positive',
    },
    {
      number: 3,
      title: 'Kendala Infrastruktur Fisik Masih Menjadi Tantangan',
      description:
        'Label pudar (27%), jarak tempat sampah (22%), dan tempat sampah penuh (19%, naik dari 16%) masih muncul sebagai kendala. Sebanyak 51% responden menilai kecukupan fasilitas masih pada level "cukup memadai".',
      tone: 'caution',
    },
    {
      number: 4,
      title: 'Perbandingan Bersifat Arah Perubahan Kelompok, Bukan Bukti Kausal',
      description:
        'Karena responden Before (N = 25) dan After (N = 37) tidak dipasangkan per individu, diarahkan mengakses media sebelum mengisi, dan berbasis laporan diri, hasil dibaca sebagai indikasi arah perubahan positif.',
      tone: 'neutral',
    },
  ],
  afterLimitations: [
    {
      title: 'Responden Before & After Tidak Berpasangan (Unmatched Samples)',
      detail:
        'Rekap Survei After (1–3 Desember 2026, N = 37) tidak memuat kolom identitas (NIM/prodi/angkatan), sehingga tingkat tumpang tindih responden dengan Survei Before (N = 25) dan jumlah anggota kelompok di dalamnya tidak dapat dipastikan.',
    },
    {
      title: 'Paparan Media Terarah Sebelum Pengisian Evaluasi',
      detail:
        'Responden Survei After diarahkan untuk mengunjungi website dan menonton video edukasi terlebih dahulu (95% selesai menonton), sehingga tingginya penerimaan materi perlu dibaca dalam konteks paparan terpandu dan potensi social desirability bias.',
    },
    {
      title: 'Laporan Diri Tanpa Pengukuran Audit Fisik Sampah',
      detail:
        'Peningkatan kebiasaan memilah (44% ke 81%) dan persepsi lingkungan lebih bersih (78%) merupakan hasil laporan diri (self-reported) dan persepsi responden, bukan hasil penimbangan atau audit isi tempat sampah secara langsung.',
    },
  ],
};
