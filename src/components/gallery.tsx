import type { Photo } from "@/data/photos";
import { Picture } from "./picture";
import { Viewer } from "./viewer";

/** Grilla de fotos (servidor) con visor. `limit` muestra solo las primeras; el visor recorre todas. */
export function Gallery({ photos, limit = photos.length, className = "", label }: {
  photos: Photo[];
  limit?: number;
  className?: string;
  label: string;
}) {
  return (
    <Viewer photos={photos} label={label}>
      <ul className={`gallery ${className}`}>
        {photos.slice(0, limit).map((p, i) => (
          <li key={p.src}>
            <button type="button" data-photo={i} aria-label={`Ampliar: ${p.alt}`}>
              <Picture src={p.src} alt={p.alt} sizes="(min-width: 900px) 33vw, 50vw" />
            </button>
          </li>
        ))}
      </ul>
      {photos.length > limit && (
        <button type="button" className="btn btn-line" data-photo={limit}>Ver las {photos.length} fotos</button>
      )}
    </Viewer>
  );
}
