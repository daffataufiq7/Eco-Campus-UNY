export type PhotoFilterId = 'normal' | 'warm' | 'vintage' | 'bw' | 'soft-green';

export interface PhotoFilterDefinition {
  id: PhotoFilterId;
  name: string;
  indonesianLabel: string;
  cssFilter: string;
  canvasFilter: string;
  tintOverlay: {
    color: string;
    opacity: number;
    blendMode: GlobalCompositeOperation;
  } | null;
  previewBadgeColor: string;
}

export const PHOTO_FILTERS: PhotoFilterDefinition[] = [
  {
    id: 'normal',
    name: 'Normal',
    indonesianLabel: 'Alami',
    cssFilter: 'none',
    canvasFilter: 'none',
    tintOverlay: null,
    previewBadgeColor: '#14532D',
  },
  {
    id: 'warm',
    name: 'Warm',
    indonesianLabel: 'Hangat',
    cssFilter: 'saturate(1.16) contrast(1.04) sepia(0.14) brightness(1.02)',
    canvasFilter: 'saturate(116%) contrast(104%) sepia(14%) brightness(102%)',
    tintOverlay: {
      color: '#F59E0B',
      opacity: 0.06,
      blendMode: 'multiply',
    },
    previewBadgeColor: '#D97706',
  },
  {
    id: 'vintage',
    name: 'Vintage',
    indonesianLabel: 'Klasik',
    cssFilter: 'sepia(0.32) contrast(0.96) brightness(1.03) saturate(0.9)',
    canvasFilter: 'sepia(32%) contrast(96%) brightness(103%) saturate(90%)',
    tintOverlay: {
      color: '#FEF3C7',
      opacity: 0.1,
      blendMode: 'multiply',
    },
    previewBadgeColor: '#92400E',
  },
  {
    id: 'bw',
    name: 'Black & White',
    indonesianLabel: 'Hitam Putih',
    cssFilter: 'grayscale(1) contrast(1.12) brightness(1.02)',
    canvasFilter: 'grayscale(100%) contrast(112%) brightness(102%)',
    tintOverlay: null,
    previewBadgeColor: '#334155',
  },
  {
    id: 'soft-green',
    name: 'Soft Green',
    indonesianLabel: 'Hijau Lembut',
    cssFilter: 'saturate(1.08) contrast(1.03) brightness(1.03) hue-rotate(4deg)',
    canvasFilter: 'saturate(108%) contrast(103%) brightness(103%) hue-rotate(4deg)',
    tintOverlay: {
      color: '#DCFCE7',
      opacity: 0.08,
      blendMode: 'soft-light',
    },
    previewBadgeColor: '#35874A',
  },
];

export function getPhotoFilterById(id: PhotoFilterId): PhotoFilterDefinition {
  return PHOTO_FILTERS.find((f) => f.id === id) || PHOTO_FILTERS[0];
}

/**
 * Applies pixel-level fallback color grading when CanvasRenderingContext2D.filter
 * is unsupported (such as older iOS Safari versions) so exported PNGs always match the selected filter.
 */
export function applyPixelFilterFallback(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  filterId: PhotoFilterId
): void {
  if (filterId === 'normal') return;

  try {
    const imgData = ctx.getImageData(x, y, width, height);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      if (filterId === 'bw') {
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const contrasted = Math.min(255, Math.max(0, (lum - 128) * 1.12 + 128));
        data[i] = contrasted;
        data[i + 1] = contrasted;
        data[i + 2] = contrasted;
      } else if (filterId === 'warm') {
        data[i] = Math.min(255, r * 1.07 + 6);
        data[i + 1] = Math.min(255, g * 1.03 + 2);
        data[i + 2] = Math.max(0, b * 0.94);
      } else if (filterId === 'vintage') {
        const tr = 0.393 * r + 0.769 * g + 0.189 * b;
        const tg = 0.349 * r + 0.686 * g + 0.168 * b;
        const tb = 0.272 * r + 0.534 * g + 0.131 * b;
        data[i] = Math.min(255, r * 0.68 + tr * 0.32);
        data[i + 1] = Math.min(255, g * 0.68 + tg * 0.32);
        data[i + 2] = Math.min(255, b * 0.68 + tb * 0.32);
      } else if (filterId === 'soft-green') {
        data[i] = Math.min(255, r * 0.99);
        data[i + 1] = Math.min(255, g * 1.05 + 4);
        data[i + 2] = Math.min(255, b * 1.01 + 2);
      }
    }

    ctx.putImageData(imgData, x, y);
  } catch {
    // Ignore cross-origin or canvas read errors
  }
}
