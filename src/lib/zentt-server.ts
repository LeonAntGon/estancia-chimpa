import "server-only";

const API_URL = (process.env.NEXT_PUBLIC_ZENTT_API_URL || "https://zentt-backend.onrender.com/api").replace(/\/+$/, "");
const PUBLIC_SLUG = process.env.NEXT_PUBLIC_ZENTT_PUBLIC_SLUG || "estanciachimpa";

/** Cada cuánto se vuelve a pedir Zentt: lo que se sube en el panel aparece en alrededor de un minuto. */
export const REVALIDATE_SECONDS = 60;

export type ZenttCabana = {
  slug: string;
  nombre: string;
  descripcion: string | null;
  capacidad: number;
  amenities: string[] | null;
  /** Número que el dueño configura en el panel de Zentt. */
  telefono_whatsapp?: string | null;
  imagenes: { id: number; imagen: string; es_portada: boolean }[];
  videos?: { id: number; url: string; proveedor: "youtube" | "instagram" | "facebook" }[];
};

/**
 * Cabañas del negocio en Zentt (GET /public/<negocio>/).
 * Devuelve [] si la cuenta todavía no existe: la web muestra sus propios datos.
 * Si Zentt falla en producción se lanza el error, así Next conserva la última página buena.
 */
export async function getZenttCabanas(): Promise<ZenttCabana[]> {
  try {
    const res = await fetch(`${API_URL}/public/${encodeURIComponent(PUBLIC_SLUG)}/`, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS },
      // Render puede tardar en despertar.
      signal: AbortSignal.timeout(60_000),
    });
    if (res.status === 404) return [];
    if (!res.ok) throw new Error(`Zentt respondió ${res.status}`);
    return ((await res.json()) as { cabanas?: ZenttCabana[] }).cabanas ?? [];
  } catch (error) {
    // Durante el build no hay página anterior que conservar.
    if (process.env.NEXT_PHASE === "phase-production-build") return [];
    throw error;
  }
}
