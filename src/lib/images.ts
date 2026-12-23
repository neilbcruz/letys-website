// src/lib/images.ts
// -----------------

// Auto-import all images
const images = import.meta.glob('@/assets/images/webp/**/*.{webp,png}', { eager: true, import: 'default' });

export interface ImageSet {
  default: string;
  srcSet?: string;
}

export const IMAGE_MAP: Record<string, ImageSet> = {};

// Build the responsive image map
for (const path in images) {
  const filename = path.split('/').pop();
  if (!filename) continue;

  const match = filename.match(/(.+?)(-(\d+)w)?\.(webp|png)$/);
  if (!match) continue;

  const [, baseName, , width] = match;
  const url = images[path] as string;

  if (!IMAGE_MAP[baseName]) IMAGE_MAP[baseName] = { default: url };

  if (width) {
    IMAGE_MAP[baseName].srcSet = IMAGE_MAP[baseName].srcSet
      ? `${IMAGE_MAP[baseName].srcSet}, ${url} ${width}w`
      : `${url} ${width}w`;
  }
}

// Return valid srcSet
export function getResponsiveImage(name: string): ImageSet {
  const img = IMAGE_MAP[name];
  if (!img) {
    console.warn(`Image not found: ${name}. Using fallback.`);
    return { default: '' };
  }
  return img;
}

// Predefined images
export const IMAGES = {
  BUKO_PIE: getResponsiveImage('buko_pie-12'),
  BUKO_TREE: getResponsiveImage('buko-tree'),
  LETY: getResponsiveImage('lety-1'),
  CASSAVA: getResponsiveImage('cassava-10'),
  PASALUBONG: getResponsiveImage('pasalubong-2'),
  MAIN_STORE: getResponsiveImage('location-main'),
  HERO: getResponsiveImage('lbp-hero'),
  HERO_NARROW: getResponsiveImage('lbp-hero-narrow'),
} as const;

export type ImageKey = keyof typeof IMAGES;

/** Brand kit primary mark, copied byte-for-byte from docs/brand-kit/assets/logo-primary-gold.svg to public/logos/. */
export const LOGO_PRIMARY_GOLD = '/logos/logo-primary-gold.svg';
