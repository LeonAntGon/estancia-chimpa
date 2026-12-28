import "server-only";
import { mergeRooms, type LiveRoom } from "./rooms";
import { getCabanas } from "./zentt";

/** Habitaciones al momento del build. Después cada visita las refresca con useLiveRooms. */
export async function getRooms(): Promise<LiveRoom[]> {
  try {
    // Render puede tardar en despertar, pero Next corta cada página a los 60 s.
    return mergeRooms(await getCabanas({ next: { revalidate: 60 }, signal: AbortSignal.timeout(40_000) }));
  } catch (error) {
    console.warn("Zentt no respondió durante el build: se publican los datos del código.", error);
    return mergeRooms([]);
  }
}
