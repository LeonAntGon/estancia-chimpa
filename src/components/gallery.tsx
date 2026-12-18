"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/data/photos";
import { ArrowLeft, ArrowRight, Close } from "./icons";

/** Grilla de fotos con visor. `limit` muestra solo las primeras; el visor recorre todas. */
export function Gallery({ photos, limit = photos.length, className = "", label }: {
  photos: Photo[];
  limit?: number;
  className?: string;
  label: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (step: number) => setIndex((i) => ((i ?? 0) + step + photos.length) % photos.length);

  return (
    <>
      <ul className={`gallery ${className}`}>
        {photos.slice(0, limit).map((p, i) => (
          <li key={p.src}>
            <button type="button" onClick={() => open(i)} aria-label={`Ampliar: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 900px) 33vw, 50vw" />
            </button>
          </li>
        ))}
      </ul>
      {photos.length > limit && (
        <button type="button" className="btn btn-line" onClick={() => open(limit)}>Ver las {photos.length} fotos</button>
      )}
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={label}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {current && (
          <figure>
            <Image key={current.src} src={current.src} alt={current.alt} width={current.w} height={current.h} sizes="100vw" />
            <figcaption aria-live="polite">{current.alt} ({(index ?? 0) + 1} de {photos.length})</figcaption>
          </figure>
        )}
        <button type="button" className="viewer-btn viewer-close" onClick={() => dialog.current?.close()} aria-label="Cerrar"><Close /></button>
        <button type="button" className="viewer-btn viewer-prev" onClick={() => move(-1)} aria-label="Foto anterior"><ArrowLeft /></button>
        <button type="button" className="viewer-btn viewer-next" onClick={() => move(1)} aria-label="Foto siguiente"><ArrowRight /></button>
      </dialog>
    </>
  );
}
