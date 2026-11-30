export interface PhotoSlotRect {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
}

export interface PhotoFrameConfig {
  id: string;
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
  exportScale: number; // Multiplier for high-DPI crisp export while preserving exact aspect ratio
  slots: [PhotoSlotRect, PhotoSlotRect, PhotoSlotRect];
}

/**
 * Konfigurasi Frame Photobooth EcoCampus (Diukur langsung dari aset asli 341 x 1024 px).
 * Ketiga slot foto telah dibersihkan dari piksel putih buram (alpha = 0)
 * sehingga foto pengguna tampil jernih di bawah dekorasi daun dan border hijau frame.
 */
export const PHOTO_FRAMES: PhotoFrameConfig[] = [
  {
    id: 'ecocampus-classic',
    name: 'EcoCampus Classic',
    description: 'Frame resmi EcoCampus FT UNY dengan 3 slot foto vertikal.',
    image: '/assets/photobooth/ecocampus-strip.png',
    width: 341,
    height: 1024,
    exportScale: 3, // Renders at 1023 x 3072 px so captured 1080p webcam photos stay crisp
    slots: [
      {
        x: 15,
        y: 93,
        width: 312,
        height: 241,
        borderRadius: 24,
      },
      {
        x: 15,
        y: 349,
        width: 312,
        height: 243,
        borderRadius: 24,
      },
      {
        x: 15,
        y: 607,
        width: 312,
        height: 242,
        borderRadius: 24,
      },
    ],
  },
];

export const DEFAULT_PHOTO_FRAME: PhotoFrameConfig = PHOTO_FRAMES[0];
