"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { Photo } from "@/data/photos";
import { ArrowLeft, ArrowRight, Close } from "./icons";

/** Abre en grande la foto del botón `data-photo` que se toque dentro de `children`. */
export function Viewer({ photos, label, children }: { photos: Photo[]; label: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  const open = (e: MouseEvent) => {
    const button = (e.target as Element).closest<HTMLElement>("[data-photo]");
    if (!button) return;
    setIndex(Number(button.dataset.photo));
    dialog.current?.showModal();
  };
  const move = (step: number) => setIndex((i) => ((i ?? 0) + step + photos.length) % photos.length);

  return (
    <>
      {/* Delegación: el teclado activa los botones, que disparan este mismo click. */}
      <div onClick={open}>{children}</div>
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
