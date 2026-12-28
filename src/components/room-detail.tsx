"use client";

import type { LiveRoom } from "@/lib/rooms";
import { useLiveRooms } from "@/lib/use-live-rooms";
import { Gallery } from "./gallery";

/** Encabezado y fotos de una habitación, con lo último cargado en el panel de Zentt. */
export function RoomDetail({ rooms, slug }: { rooms: LiveRoom[]; slug: string }) {
  const room = useLiveRooms(rooms).find((r) => r.slug === slug)!;
  return (
    <>
      <div className="room-head">
        <h1 id="nombre">{room.name}</h1>
        <p>{room.type}. {room.summary} Hasta {room.capacity} personas, con desayuno.</p>
      </div>
      <Gallery photos={room.photos} className="gallery-feature" label={`Fotos de ${room.name}`} />
    </>
  );
}
