import { getImageProps } from "next/image";

/** Foto que llena su contenedor, optimizada como next/image pero sin JavaScript en el navegador. */
export function Picture({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const { props } = getImageProps({ src, alt, sizes, fill: true, quality: 65 });
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={alt} />;
}
