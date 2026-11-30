import { GAME_ITEMS } from '../data/gameItems';
import { WASTE_CATEGORY_LIST } from '../config/siteConfig';
import { GAME_LEVELS } from '../config/gameConfig';

const imageCache: Map<string, HTMLImageElement> = new Map();

export function preloadGameImages(): void {
  if (typeof window === 'undefined') return;

  const paths = new Set<string>();
  GAME_ITEMS.forEach((i) => paths.add(i.sprite));
  WASTE_CATEGORY_LIST.forEach((c) => paths.add(c.binPath));
  GAME_LEVELS.forEach((l) => paths.add(l.backgroundSvg));

  paths.forEach((src) => {
    if (!imageCache.has(src)) {
      const img = new Image();
      img.src = src;
      imageCache.set(src, img);
    }
  });
}

export function getCachedImage(src: string): HTMLImageElement | null {
  let img = imageCache.get(src);
  if (!img && typeof window !== 'undefined') {
    img = new Image();
    img.src = src;
    imageCache.set(src, img);
  }
  if (img && img.complete && img.naturalWidth > 0) {
    return img;
  }
  return null;
}
