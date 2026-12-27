import type { ImageLoaderProps } from "next/image";

// All variants are generated ahead of time for the static Pages deployment.
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (!src.endsWith(".webp")) return src;
  const size = width <= 480 ? 480 : width <= 768 ? 768 : 960;
  return size === 960 ? src : src.replace(/\.webp$/, "-" + size + ".webp");
}
