"use client";

import Link from "next/link";
import type { LiveRoom } from "@/lib/rooms";
import { useLiveRooms } from "@/lib/use-live-rooms";
import { Picture } from "./picture";

export function RoomsGrid({ rooms }: { rooms: LiveRoom[] }) {
  return (
    <ul className="rooms">
      {useLiveRooms(rooms).map((r) => (
        <li className="room" key={r.slug}>
          <div className="arch">
            <Picture src={r.photos[0].src} alt={r.photos[0].alt} sizes="(min-width: 860px) 390px, (min-width: 560px) 50vw, 100vw" />
          </div>
          <h3><Link href={`/habitaciones/${r.slug}`}>{r.name}</Link></h3>
          <p className="room-desc">{r.description}</p>
          <p>Hasta {r.capacity} personas</p>
        </li>
      ))}
    </ul>
  );
}
