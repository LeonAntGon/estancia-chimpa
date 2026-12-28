/** Las fotos propias tienen copias por ancho (scripts/build-images.mjs); las del panel de Zentt van directo. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/^\/img\/([^/]+)\.(?:webp|png)$/, `/img/w/$1-${width}.webp`);
}
