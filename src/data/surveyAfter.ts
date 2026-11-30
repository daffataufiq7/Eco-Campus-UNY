export interface SurveyAfterData {
  isAvailable: boolean;
  emptyStateMessage: string;
  comparisonIntegrityNote: string;
  lastUpdated: string | null;
  metrics: {
    totalResponses: number;
    knowledgePercentage: number;
    frequentlyOrAlwaysSortingPercentage: number;
    frequentlyOrAlwaysDisposingPercentage: number;
  } | null;
}

/**
 * Konfigurasi Data Survei Pasca-Kegiatan (After Survey).
 * PENTING: Jangan mengisi angka dummy atau hasil rekayasa.
 * Ubah `isAvailable` menjadi `true` dan isi `metrics` hanya setelah
 * kuesioner evaluasi pasca-kegiatan benar-benar dilaksanakan dan dianalisis.
 */
export const SURVEY_AFTER_DATA: SurveyAfterData = {
  isAvailable: false,
  emptyStateMessage: 'Data evaluasi pasca-kegiatan belum tersedia.',
  comparisonIntegrityNote:
    'Fitur perbandingan disiapkan untuk data evaluasi pasca-kegiatan yang valid. Jangan membandingkan kelompok responden yang tidak sepadan seolah-olah merupakan individu yang sama tanpa metode pencocokan (matched respondents) yang jelas.',
  lastUpdated: null,
  metrics: null,
};
