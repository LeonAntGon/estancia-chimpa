"use client";

import Link from "next/link";
import type { LiveRoom } from "@/lib/rooms";
import { useLiveRooms } from "@/lib/use-live-rooms";
import { Gallery } from "./gallery";

/** Encabezado, comodidades y fotos de una habitación, con lo último cargado en el panel de Zentt. */
export function RoomDetail({ rooms, slug }: { rooms: LiveRoom[]; slug: string }) {
  const all = useLiveRooms(rooms);
  const room = all.find((r) => r.slug === slug)!;
  return (
    <>
      <div className="room-head">
        <h1 id="nombre">{room.name}</h1>
        <p className="room-text">{room.description}</p>
        <p>Hasta {room.capacity} personas.</p>
        {room.amenities.length > 0 && (
          <ul className="room-amenities" aria-label="Comodidades">
            {room.amenities.map((a) => <li key={a}>{a}</li>)}
          </ul>
        )}
      </div>
      <Gallery photos={room.photos} className="gallery-feature" label={`Fotos de ${room.name}`} />
      <h2 style={{ marginTop: 56, fontSize: "1.6rem" }}>Otras habitaciones</h2>
      <ul className="others">
        {all.filter((r) => r.slug !== slug).map((r) => (
          <li key={r.slug}><Link className="btn btn-line" href={`/habitaciones/${r.slug}`}>{r.name}</Link></li>
        ))}
      </ul>
    </>
  );
}
