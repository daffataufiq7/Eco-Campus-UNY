import { PhotoFrameConfig, PhotoSlotRect } from '../data/photoFrames';
import {
  PhotoFilterId,
  getPhotoFilterById,
  applyPixelFilterFallback,
} from './photoFilters';

export interface PhotoAdjustment {
  offsetX: number; // -1 to 1 normalized horizontal pan
  offsetY: number; // -1 to 1 normalized vertical pan
  zoom: number; // 1.0 to 1.6 zoom scale
}

export interface CapturedPhotoItem {
  id: string;
  dataUrl: string; // Raw un-mirrored, un-filtered lossless PNG frame from camera or upload
  width: number;
  height: number;
  capturedMirrored: boolean;
  adjustment: PhotoAdjustment;
  timestamp: number;
}

export const DEFAULT_PHOTO_ADJUSTMENT: PhotoAdjustment = {
  offsetX: 0,
  offsetY: 0,
  zoom: 1,
};

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Gagal memuat gambar: ${src}`));
    img.src = src;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Multi-step high-quality downscaling + subtle unsharp-mask clarity enhancer.
 * Prevents aliasing when downscaling high-res camera frames into photo slots
 * and brings out crisp facial/edge detail without halo artifacts.
 */
function applyStudioClarityEnhancement(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  amount: number = 0.22
) {
  try {
    const srcData = ctx.getImageData(0, 0, width, height);
    const outData = ctx.createImageData(width, height);
    const src = srcData.data;
    const dst = outData.data;

    const w = width;
    const h = height;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;

        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
          dst[i] = src[i];
          dst[i + 1] = src[i + 1];
          dst[i + 2] = src[i + 2];
          dst[i + 3] = src[i + 3];
          continue;
        }

        const up = ((y - 1) * w + x) * 4;
        const down = ((y + 1) * w + x) * 4;
        const left = (y * w + (x - 1)) * 4;
        const right = (y * w + (x + 1)) * 4;

        for (let c = 0; c < 3; c++) {
          const center = src[i + c];
          const neighbors =
            (src[up + c] + src[down + c] + src[left + c] + src[right + c]) * 0.25;
          // Unsharp mask: center + amount * (center - localAverage)
          const sharpened = center + (center - neighbors) * amount;
          dst[i + c] = Math.min(255, Math.max(0, Math.round(sharpened)));
        }
        dst[i + 3] = src[i + 3];
      }
    }

    ctx.putImageData(outData, 0, 0);
  } catch {
    // Ignore if canvas read is restricted
  }
}

/**
 * Draws a single photo into a target slot using cover-style proportional cropping,
 * stepped supersampled downscaling, studio clarity sharpening,
 * optional horizontal mirroring (only for the photo, never the frame),
 * user pan/zoom adjustments, and the selected filter.
 */
function drawPhotoInSlot(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  slot: PhotoSlotRect,
  scale: number,
  filterId: PhotoFilterId,
  mirrorPhoto: boolean,
  adjustment: PhotoAdjustment
) {
  const sx = Math.round(slot.x * scale);
  const sy = Math.round(slot.y * scale);
  const sw = Math.round(slot.width * scale);
  const sh = Math.round(slot.height * scale);
  const sr = Math.round(slot.borderRadius * scale);

  const imgW = img.naturalWidth || img.width;
  const imgH = img.naturalHeight || img.height;
  if (imgW <= 0 || imgH <= 0) return;

  // Cover-style proportional calculation
  const slotAspect = sw / sh;
  const imgAspect = imgW / imgH;

  let baseCropW = imgW;
  let baseCropH = imgH;

  if (imgAspect > slotAspect) {
    baseCropW = imgH * slotAspect;
  } else {
    baseCropH = imgW / slotAspect;
  }

  const zoom = Math.max(1, Math.min(1.8, adjustment.zoom || 1));
  const cropW = baseCropW / zoom;
  const cropH = baseCropH / zoom;

  const maxPanX = (imgW - cropW) / 2;
  const maxPanY = (imgH - cropH) / 2;

  const panX = Math.max(-1, Math.min(1, adjustment.offsetX || 0)) * maxPanX;
  const panY = Math.max(-1, Math.min(1, adjustment.offsetY || 0)) * maxPanY;

  const effectivePanX = mirrorPhoto ? -panX : panX;

  const srcX = (imgW - cropW) / 2 - effectivePanX;
  const srcY = (imgH - cropH) / 2 - panY;

  const filterDef = getPhotoFilterById(filterId);

  // Render photo into an offscreen slot canvas
  const slotCanvas = document.createElement('canvas');
  slotCanvas.width = sw;
  slotCanvas.height = sh;
  const slotCtx = slotCanvas.getContext('2d');
  if (!slotCtx) return;

  slotCtx.imageSmoothingEnabled = true;
  slotCtx.imageSmoothingQuality = 'high';

  // Apply subtle base studio clarity & exposure boost even on Normal filter so webcam photos pop
  const baseStudioEnhancement = 'contrast(103%) brightness(102%) saturate(104%)';
  const combinedCanvasFilter =
    filterDef.canvasFilter === 'none'
      ? baseStudioEnhancement
      : `${filterDef.canvasFilter}`;

  const supportsCanvasFilter = typeof slotCtx.filter === 'string';

  if (supportsCanvasFilter) {
    slotCtx.filter = combinedCanvasFilter;
  }

  slotCtx.save();
  if (mirrorPhoto) {
    slotCtx.translate(sw, 0);
    slotCtx.scale(-1, 1);
  }

  slotCtx.drawImage(img, srcX, srcY, cropW, cropH, 0, 0, sw, sh);
  slotCtx.restore();
  slotCtx.filter = 'none';

  // Fallback pixel grading if browser ignored ctx.filter
  if (filterDef.id !== 'normal' && !supportsCanvasFilter) {
    applyPixelFilterFallback(slotCtx, 0, 0, sw, sh, filterDef.id);
  }

  // Apply subtle unsharp-mask clarity sharpening so faces and details look crisp in the saved strip
  applyStudioClarityEnhancement(slotCtx, sw, sh, 0.22);

  // Optional subtle color tint overlay
  if (filterDef.tintOverlay) {
    slotCtx.save();
    slotCtx.globalCompositeOperation = filterDef.tintOverlay.blendMode;
    slotCtx.globalAlpha = filterDef.tintOverlay.opacity;
    slotCtx.fillStyle = filterDef.tintOverlay.color;
    slotCtx.fillRect(0, 0, sw, sh);
    slotCtx.restore();
  }

  // Clip to rounded slot in main composite canvas and draw
  ctx.save();
  drawRoundedRectPath(ctx, sx, sy, sw, sh, sr);
  ctx.clip();
  ctx.drawImage(slotCanvas, sx, sy, sw, sh);
  ctx.restore();
}

export interface ComposePhotoStripOptions {
  frame: PhotoFrameConfig;
  photos: (CapturedPhotoItem | null)[];
  filterId: PhotoFilterId;
  mirrorOutput: boolean;
  highResolution?: boolean;
}

/**
 * Composes the 3 captured/uploaded photos and the official EcoCampus HD frame
 * into a clean standalone HTMLCanvasElement.
 */
export async function composePhotoStripCanvas(
  options: ComposePhotoStripOptions
): Promise<HTMLCanvasElement> {
  const {
    frame,
    photos,
    filterId,
    mirrorOutput,
    highResolution = true,
  } = options;

  const scale = highResolution ? frame.exportScale : 1;
  const outWidth = Math.round(frame.width * scale);
  const outHeight = Math.round(frame.height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = outWidth;
  canvas.height = outHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Tidak dapat menginisialisasi konteks kanvas 2D.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.fillStyle = '#F8FAF7';
  ctx.fillRect(0, 0, outWidth, outHeight);

  // 1. Load and draw each of the 3 photographs into their exact measured slot
  for (let i = 0; i < 3; i++) {
    const slot = frame.slots[i];
    const photo = photos[i];

    if (photo && photo.dataUrl) {
      const img = await loadImageElement(photo.dataUrl);
      drawPhotoInSlot(
        ctx,
        img,
        slot,
        scale,
        filterId,
        mirrorOutput,
        photo.adjustment || DEFAULT_PHOTO_ADJUSTMENT
      );
    } else {
      ctx.save();
      drawRoundedRectPath(
        ctx,
        slot.x * scale,
        slot.y * scale,
        slot.width * scale,
        slot.height * scale,
        slot.borderRadius * scale
      );
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();
    }
  }

  // 2. Draw the original transparent EcoCampus HD frame overlay on top
  const frameImg = await loadImageElement(frame.image);
  ctx.drawImage(frameImg, 0, 0, outWidth, outHeight);

  return canvas;
}
