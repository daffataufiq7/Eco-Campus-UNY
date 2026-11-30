export interface AchievementDefinition {
  id: string;
  title: string;
  indonesianTitle: string;
  description: string;
  badgeSvg: string;
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'green-beginner',
    title: 'Green Beginner',
    indonesianTitle: 'Pemula Hijau',
    description: 'Menyelesaikan satu ronde permainan Catch the Waste hingga waktu habis.',
    badgeSvg: '/assets/game/achievements/green-beginner.svg',
  },
  {
    id: 'waste-explorer',
    title: 'Waste Explorer',
    indonesianTitle: 'Penjelajah Sampah',
    description: 'Mencapai akurasi klasifikasi minimal 60% dalam satu ronde.',
    badgeSvg: '/assets/game/achievements/waste-explorer.svg',
  },
  {
    id: 'ecocampus-hero',
    title: 'EcoCampus Hero',
    indonesianTitle: 'Pahlawan EcoCampus',
    description: 'Mencapai akurasi klasifikasi minimal 90% dalam satu ronde.',
    badgeSvg: '/assets/game/achievements/ecocampus-hero.svg',
  },
  {
    id: 'combo-master',
    title: 'Combo Master',
    indonesianTitle: 'Master Combo',
    description: 'Berhasil menangkap 5 sampah berturut-turut dengan kategori yang tepat (Combo x2).',
    badgeSvg: '/assets/game/achievements/combo-master.svg',
  },
  {
    id: 'perfect-sorter',
    title: 'Perfect Sorter',
    indonesianTitle: 'Pemilah Sempurna',
    description: 'Menyelesaikan satu ronde penuh tanpa kesalahan klasifikasi dan tanpa sampah terlewat.',
    badgeSvg: '/assets/game/achievements/perfect-sorter.svg',
  },
];

export interface AchievementEvalInput {
  completedRound: boolean;
  correctCatches: number;
  incorrectCatches: number;
  missedObjects: number;
  classificationAccuracy: number;
  highestCombo: number;
}

export function evaluateEarnedAchievements(input: AchievementEvalInput): string[] {
  const earned: string[] = [];

  if (input.completedRound && input.correctCatches > 0) {
    earned.push('green-beginner');
  }

  if (input.correctCatches >= 3 && input.classificationAccuracy >= 60) {
    earned.push('waste-explorer');
  }

  if (input.correctCatches >= 5 && input.classificationAccuracy >= 90) {
    earned.push('ecocampus-hero');
  }

  if (input.highestCombo >= 5) {
    earned.push('combo-master');
  }

  if (
    input.completedRound &&
    input.correctCatches >= 5 &&
    input.incorrectCatches === 0 &&
    input.missedObjects === 0
  ) {
    earned.push('perfect-sorter');
  }

  return earned;
}
