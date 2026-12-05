const RASTER_EXT = /\.(png|jpe?g|webp)$/i;

/** Use widths that exist under public/ (512, 640, 960 suffixes). */
export const CARD_IMAGE_WIDTHS = [512, 640] as const;
export const CARD_IMAGE_SIZES = '(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw';
/** 512w matches hero slider display (~487px at 1x); 640/960 for larger viewports and retina. */
export const HERO_IMAGE_WIDTHS = [512, 640, 960] as const;
export const HERO_IMAGE_SIZES = '(min-width: 1024px) 490px, 100vw';
/** Product gallery thumbs — must match generated -512/-640.webp files. */
export const THUMB_IMAGE_WIDTHS = [512, 640] as const;
export const DEFAULT_IMAGE_WIDTHS = [640, 960] as const;

export function stripRasterExt(src: string): string {
  return src.replace(RASTER_EXT, '');
}

export function webpSrc(src: string, width: number): string {
  if (isRemoteAssetSrc(src)) return src;
  return `${stripRasterExt(src)}-${width}.webp`;
}

export function isRemoteAssetSrc(src: string): boolean {
  return /^https?:\/\//i.test(src);
}

export function responsiveSrcSet(src: string, widths: readonly number[] = DEFAULT_IMAGE_WIDTHS): string {
  if (isRemoteAssetSrc(src)) {
    return `${src} ${widths[widths.length - 1] ?? 960}w`;
  }
  return widths.map((width) => `${webpSrc(src, width)} ${width}w`).join(', ');
}

/** Smallest variant — used as img src so Lighthouse and no-srcset clients get the right size. */
export function defaultWebpSrc(src: string, widths: readonly number[]): string {
  if (isRemoteAssetSrc(src)) return src;
  return webpSrc(src, widths[0] ?? 640);
}
