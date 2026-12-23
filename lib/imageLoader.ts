import optimized from './optimized-images.json';

/* Serves the WebP copies made by scripts/optimize-images.py.
   Anything without copies (logos, YouTube thumbnails) is served as it is. */
const WIDTHS = [640, 1280, 1920];
const known = new Set<string>(optimized);

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!known.has(src)) return src;
  const stem = src.split('/').pop()!.replace(/\.jpg$/, '');
  const w = WIDTHS.find(x => x >= width) ?? 1920;
  return `/images/opt/${stem}-${w}.webp`;
}
