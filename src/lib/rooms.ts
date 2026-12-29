import { amenityLabels } from "@/data/amenities";
import { rooms, type Room } from "@/data/rooms";
import type { ZenttCabana } from "./zentt";

export type LiveRoom = Room & {
  description: string;
  amenities: string[];
  /** true cuando la habitación existe en Zentt y por lo tanto tiene calendario. */
  connected: boolean;
  whatsapp: string;
};

/**
 * Habitaciones del sitio combinadas con el panel de Zentt (cada habitación es una "cabaña" con el mismo slug).
 * Manda el panel: nombre, descripción, capacidad, comodidades y fotos. Lo del código queda de respaldo.
 * Excepción: si las fotos del panel son todavía las de la primera carga, van las del código, que están en mejor calidad.
 */
export function mergeRooms(zentt: ZenttCabana[]): LiveRoom[] {
  return rooms.map((room) => {
    const remote = zentt.find((c) => c.slug === room.slug);
    const images = [...(remote?.imagenes ?? [])].sort((a, b) => Number(b.es_portada) - Number(a.es_portada) || a.id - b.id);
    const inPanel = images.map((i) => i.imagen.match(/estancia-chimpa-([^/]+)\.webp/)?.[1]).join(" ");
    return {
      ...room,
      name: remote?.nombre || room.name,
      description: remote?.descripcion?.trim() || `${room.type}. ${room.summary}`,
      amenities: (remote?.amenities ?? []).flatMap((code) => amenityLabels[code] ?? []),
      capacity: remote?.capacidad || room.capacity,
      photos: images.length && inPanel !== room.firstUpload
        ? images.map((i, n) => ({ src: i.imagen, alt: `${remote?.nombre || room.name}, foto ${n + 1}`, w: 1200, h: 1600 }))
        : room.photos,
      connected: Boolean(remote),
      whatsapp: (remote?.telefono_whatsapp ?? "").replace(/\D/g, ""),
    };
  });
}
