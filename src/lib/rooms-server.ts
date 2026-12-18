import "server-only";
import { rooms, type Room } from "@/data/rooms";
import { getZenttCabanas } from "./zentt-server";

export type LiveRoom = Room & {
  /** true cuando la habitación existe en Zentt y por lo tanto tiene calendario. */
  connected: boolean;
  whatsapp: string;
};

/**
 * Habitaciones del sitio combinadas con el panel de Zentt (cada habitación es una "cabaña" con el mismo slug).
 * Las fotos subidas al panel reemplazan a las del código.
 */
export async function getRooms(): Promise<LiveRoom[]> {
  const zentt = await getZenttCabanas();
  return rooms.map((room) => {
    const remote = zentt.find((c) => c.slug === room.slug);
    const images = [...(remote?.imagenes ?? [])].sort((a, b) => Number(b.es_portada) - Number(a.es_portada) || a.id - b.id);
    return {
      ...room,
      photos: images.length
        ? images.map((i, n) => ({ src: i.imagen, alt: `${room.name}, foto ${n + 1}`, w: 1200, h: 1600 }))
        : room.photos,
      connected: Boolean(remote),
      whatsapp: (remote?.telefono_whatsapp ?? "").replace(/\D/g, ""),
    };
  });
}
