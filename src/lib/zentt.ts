import { addDays } from "./dates";

const API_URL = (process.env.NEXT_PUBLIC_ZENTT_API_URL || "https://zentt-backend.onrender.com/api").replace(/\/+$/, "");
const PUBLIC_SLUG = process.env.NEXT_PUBLIC_ZENTT_PUBLIC_SLUG || "estanciachimpa";

export type ZenttCabana = {
  slug: string;
  nombre: string;
  descripcion?: string | null;
  capacidad: number;
  /** Códigos del catálogo de Zentt (ver src/data/amenities.ts). */
  amenities?: string[] | null;
  /** Número que el dueño configura en el panel de Zentt. */
  telefono_whatsapp?: string | null;
  imagenes: { id: number; imagen: string; es_portada: boolean }[];
};

/** Cabañas del negocio (GET /public/<negocio>/). Devuelve [] si la cuenta todavía no existe en Zentt. */
export async function getCabanas(init?: RequestInit): Promise<ZenttCabana[]> {
  const res = await fetch(`${API_URL}/public/${encodeURIComponent(PUBLIC_SLUG)}/`, { headers: { Accept: "application/json" }, ...init });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`Zentt respondió ${res.status}`);
  return ((await res.json()) as { cabanas?: ZenttCabana[] }).cabanas ?? [];
}

type FechaOcupada = { check_in: string; check_out: string };

/**
 * Noches ocupadas de una cabaña de Zentt.
 * Punto de conexión: GET /public/<negocio>/cabana/<zenttId>/fechas_ocupadas/ — el mismo que usa la web
 * de Cabañas La Norita (ver webs-acopladas/web-la-norita/src/lib/zenttApi.ts). Cada reserva ocupa las
 * noches desde check_in hasta la noche anterior a check_out.
 */
export async function getNochesOcupadas(zenttId: string, signal?: AbortSignal): Promise<Set<string>> {
  const url = `${API_URL}/public/${encodeURIComponent(PUBLIC_SLUG)}/cabana/${encodeURIComponent(zenttId)}/fechas_ocupadas/`;
  const res = await fetch(url, { signal, headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Zentt respondió ${res.status}`);
  const data = (await res.json()) as FechaOcupada[];
  const nights = new Set<string>();
  for (const r of data) {
    for (let d = r.check_in; d < r.check_out; d = addDays(d, 1)) nights.add(d);
  }
  return nights;
}

export type ReservaPayload = {
  nombre_turista: string;
  email_turista: string;
  telefono_turista: string;
  adultos: number;
  ninos: number;
  mascotas: boolean;
  mascotas_detalle: string;
  motivo_viaje: string;
  notas: string;
  /** Primera noche (YYYY-MM-DD). */
  check_in: string;
  /** Día de salida, exclusivo (YYYY-MM-DD): la mañana siguiente a la última noche. */
  check_out: string;
};

export class ZenttError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ZenttError";
    this.status = status;
  }
}

/**
 * Crea la solicitud de reserva de una cabaña en Zentt.
 * POST /public/<negocio>/cabana/<zenttId>/reservas/ — mismo contrato que usa la web de La Norita.
 * Responde 409 si las fechas ya no están libres.
 */
export async function createReserva(zenttId: string, payload: ReservaPayload): Promise<void> {
  const url = `${API_URL}/public/${encodeURIComponent(PUBLIC_SLUG)}/cabana/${encodeURIComponent(zenttId)}/reservas/`;
  const res = await fetch(url, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (res.ok) return;
  let detail = "";
  try {
    const data = (await res.json()) as Record<string, unknown>;
    detail = typeof data.detail === "string" ? data.detail : "";
    if (!detail) {
      const first = Object.values(data).find((v) => Array.isArray(v) && typeof v[0] === "string") as string[] | undefined;
      detail = first?.[0] ?? "";
    }
  } catch { /* sin cuerpo JSON */ }
  throw new ZenttError(detail || "No pudimos enviar la reserva.", res.status);
}
