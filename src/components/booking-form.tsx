"use client";

import { useEffect, useId, useRef, useState } from "react";
import { contactHref, site } from "@/data/site";
import { addDays, formatDate, nightsBetween, plural, todayIso } from "@/lib/dates";
import type { LiveRoom } from "@/lib/rooms";
import { useLiveRooms } from "@/lib/use-live-rooms";
import { createReserva, getNochesOcupadas, ZenttError } from "@/lib/zentt";
import { RangeCalendar } from "./calendar";
import { Minus, Plus } from "./icons";
import { PhoneField } from "./phone-field";

/** Mismos códigos que el formulario de Zentt / La Norita. */
const REASONS = [
  ["", "Elegí una opción"],
  ["vacaciones", "Vacaciones"],
  ["trabajo", "Trabajo"],
  ["escapada", "Escapada romántica"],
  ["familia", "Familia"],
  ["otro", "Otro"],
] as const;
const reasonLabel = (v: string) => REASONS.find(([k]) => k === v)?.[1] ?? v;

type Errors = Partial<Record<"fechas" | "nombre" | "telefono" | "email" | "personas", string>>;

function Counter({ label, hint, value, min, max, onChange }: {
  label: string; hint: string; value: number; min: number; max: number; onChange: (n: number) => void;
}) {
  return (
    <div className="counter">
      <div>
        <p className="counter-l">{label}</p>
        <p className="counter-h">{hint}</p>
      </div>
      <div className="counter-c" role="group" aria-label={label}>
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Quitar ${label.toLowerCase()}`}><Minus width={16} height={16} /></button>
        <output aria-live="polite" aria-label={`${label}: ${value}`}>{value}</output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Sumar ${label.toLowerCase()}`}><Plus width={16} height={16} /></button>
      </div>
    </div>
  );
}

/**
 * Formulario de consulta y reserva, con los mismos campos que el resto de las webs de Zentt.
 * Si la habitación existe en Zentt muestra su calendario real y envía la solicitud al sistema;
 * si no, arma el mensaje para WhatsApp.
 */
export function BookingForm({ rooms: initialRooms, initial }: { rooms: LiveRoom[]; initial?: string }) {
  const rooms = useLiveRooms(initialRooms);
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const formRef = useRef<HTMLFormElement>(null);

  const [slug, setSlug] = useState(initial ?? rooms[0].slug);
  const room = rooms.find((r) => r.slug === slug) ?? rooms[0];
  const connected = room.connected;
  const capacity = room.capacity;
  const numero = room.whatsapp || site.whatsapp;

  const [range, setRange] = useState({ from: "", to: "" });
  const [adultos, setAdultos] = useState(2);
  const [ninos, setNinos] = useState(0);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [mascotas, setMascotas] = useState(false);
  const [mascotasDetalle, setMascotasDetalle] = useState("");
  const [motivo, setMotivo] = useState("");
  const [notas, setNotas] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState("");

  const today = todayIso();
  const nights = nightsBetween(range.from, range.to);
  const guests = adultos + ninos;

  const [blocked, setBlocked] = useState<Set<string> | null>(null);
  const [failed, setFailed] = useState(false);
  // Si el calendario no carga, el formulario sigue funcionando por WhatsApp.
  const live = connected && !failed;
  useEffect(() => {
    if (!connected) return;
    const ctl = new AbortController();
    setBlocked(null);
    setFailed(false);
    getNochesOcupadas(slug, ctl.signal).then(setBlocked, (e) => e.name !== "AbortError" && setFailed(true));
    return () => ctl.abort();
  }, [connected, slug]);

  /** Cada contador se mueve siempre; si el total se pasa del máximo, cede el otro. */
  const changeAdultos = (n: number) => {
    const a = Math.max(1, Math.min(n, capacity));
    setAdultos(a);
    if (a + ninos > capacity) setNinos(Math.max(0, capacity - a));
  };
  const changeNinos = (n: number) => {
    const k = Math.max(0, Math.min(n, capacity - 1));
    setNinos(k);
    if (adultos + k > capacity) setAdultos(Math.max(1, capacity - k));
  };
  const pickRoom = (next: string) => {
    const cap = rooms.find((r) => r.slug === next)?.capacity ?? 2;
    setSlug(next);
    setRange({ from: "", to: "" });
    const a = Math.min(adultos, cap);
    setAdultos(a);
    setNinos(Math.min(ninos, cap - a));
  };

  const buildMessage = () => {
    const lines = [
      live
        ? `Hola! Acabo de enviar una solicitud de reserva en ${site.name}.`
        : `Hola! Quiero consultar disponibilidad en ${site.name}.`,
      `Habitación: ${room.name}`,
      `Llegada: ${formatDate(range.from)}`,
      `Salida: ${formatDate(range.to)} (${plural(nights, "noche", "noches")})`,
      `Personas: ${plural(adultos, "adulto", "adultos")}${ninos ? ` y ${plural(ninos, "niño", "niños")}` : ""}`,
      `Nombre: ${nombre.trim()}`,
      `WhatsApp: ${telefono}`,
      `Email: ${email.trim()}`,
    ];
    if (mascotas) lines.push(`Mascotas: sí${mascotasDetalle.trim() ? ` (${mascotasDetalle.trim()})` : ""}`);
    if (motivo) lines.push(`Motivo del viaje: ${reasonLabel(motivo)}`);
    if (notas.trim()) lines.push(`Notas: ${notas.trim()}`);
    return lines.join("\n");
  };

  const validate = () => {
    const next: Errors = {};
    if (!nombre.trim()) next.nombre = "Ingresá tu nombre y apellido.";
    if (!/^\+[1-9]\d{7,14}$/.test(telefono)) next.telefono = "Ingresá un WhatsApp válido.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Ingresá un email válido.";
    if (!range.from || !range.to) next.fechas = "Elegí las fechas de llegada y salida.";
    else if (nights < 1) next.fechas = "La estadía debe ser de al menos una noche.";
    if (guests > capacity) next.personas = `Entran hasta ${capacity} personas en total.`;
    setErrors(next);
    return next;
  };

  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setDone(false);
    const next = validate();
    const first = (["fechas", "nombre", "telefono", "email", "personas"] as const).find((k) => next[k]);
    if (first) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
      return;
    }
    const message = buildMessage();
    const url = contactHref(message, numero);
    setSent(url);

    // Con la habitación conectada a Zentt, la solicitud entra directo al sistema de reservas.
    if (live) {
      // Se abre antes de esperar a Zentt: si se abre después, el navegador la bloquea.
      const waWindow = window.open("", "_blank");
      if (waWindow) waWindow.opener = null;
      setSending(true);
      try {
        await createReserva(slug, {
          nombre_turista: nombre.trim(),
          email_turista: email.trim(),
          telefono_turista: telefono,
          adultos,
          ninos,
          mascotas,
          mascotas_detalle: mascotas ? mascotasDetalle.trim() : "",
          motivo_viaje: motivo,
          notas: notas.trim(),
          check_in: range.from,
          check_out: range.to,
        });
        setDone(true);
        if (waWindow) waWindow.location.href = url;
        setRange({ from: "", to: "" });
        getNochesOcupadas(slug).then(setBlocked, () => {});
      } catch (err) {
        waWindow?.close();
        setSubmitError(
          err instanceof ZenttError && err.status === 409
            ? "Esas fechas ya no están disponibles. Elegí otras noches."
            : err instanceof ZenttError && err.status === 400
              ? err.message
              : "No pudimos enviar la solicitud. Probá de nuevo o consultanos por WhatsApp.",
        );
        if (err instanceof ZenttError && err.status === 409) getNochesOcupadas(slug).then(setBlocked, () => {});
      } finally {
        setSending(false);
      }
      return;
    }
    window.open(url, "_blank", "noopener");
  };

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <fieldset className="units">
        <legend>Habitación</legend>
        <div className="units-row">
          {rooms.map((r) => (
            <label key={r.slug} className="chip">
              <input type="radio" name={`${uid}-room`} checked={slug === r.slug} onChange={() => pickRoom(r.slug)} />
              <span>{r.name}</span>
            </label>
          ))}
        </div>
        <p className="hint">{room.type}. Hasta {room.capacity} personas.</p>
      </fieldset>

      {connected && failed && <p className="note">No pudimos cargar el calendario de esta habitación. Elegí fechas igual y consultanos por WhatsApp.</p>}
      {live ? (
        <div data-field="fechas" tabIndex={-1}>
          {blocked === null ? (
            <p className="note" role="status">Cargando el calendario…</p>
          ) : null}
          {blocked !== null && <RangeCalendar from={range.from} to={range.to} onChange={setRange} blocked={blocked} />}
          {errors.fechas && <p className="err" id={id("e-fechas")}>{errors.fechas}</p>}
        </div>
      ) : (
        <div>
          <div className="dates">
            <div className="field">
              <label htmlFor={id("in")}>Llegada</label>
              <input id={id("in")} data-field="fechas" type="date" name="llegada" autoComplete="off" min={today} value={range.from} aria-invalid={Boolean(errors.fechas)} aria-describedby={errors.fechas ? id("e-fechas") : undefined}
                onChange={(e) => setRange({ from: e.target.value, to: e.target.value >= range.to ? "" : range.to })} />
            </div>
            <div className="field">
              <label htmlFor={id("out")}>Salida</label>
              <input id={id("out")} type="date" name="salida" autoComplete="off" min={range.from ? addDays(range.from, 1) : today} value={range.to} aria-invalid={Boolean(errors.fechas)}
                onChange={(e) => setRange((r) => ({ ...r, to: e.target.value }))} />
            </div>
          </div>
          {errors.fechas && <p className="err" id={id("e-fechas")}>{errors.fechas}</p>}
        </div>
      )}
      {nights > 0 && <p className="note" role="status">{plural(nights, "noche", "noches")} · {plural(guests, "huésped", "huéspedes")}</p>}

      <div className="counters">
        <Counter label="Adultos" hint="Mayores" value={adultos} min={1} max={capacity} onChange={changeAdultos} />
        <Counter label="Niños" hint="Menores" value={ninos} min={0} max={Math.max(0, capacity - 1)} onChange={changeNinos} />
      </div>
      <p className="note" data-field="personas" tabIndex={-1}>{`Máximo ${capacity} personas en total.`}</p>
      {errors.personas && <p className="err">{errors.personas}</p>}

      <div className="field">
        <label htmlFor={id("nombre")}>Nombre y apellido</label>
        <input id={id("nombre")} data-field="nombre" name="nombre" type="text" autoComplete="name" maxLength={100} placeholder="Ej. María Pérez…" required value={nombre} onChange={(e) => setNombre(e.target.value)} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? id("e-nombre") : undefined} />
        {errors.nombre && <p className="err" id={id("e-nombre")}>{errors.nombre}</p>}
      </div>

      <div className="field">
        <label htmlFor={id("tel")}>WhatsApp</label>
        <PhoneField id={id("tel")} value={telefono} onChange={setTelefono} invalid={Boolean(errors.telefono)} describedBy={`${id("h-tel")}${errors.telefono ? ` ${id("e-tel")}` : ""}`} />
        <p className="hint" id={id("h-tel")}>Elegí el país y escribí el número. El código se agrega solo.</p>
        {errors.telefono && <p className="err" id={id("e-tel")}>{errors.telefono}</p>}
      </div>

      <div className="field">
        <label htmlFor={id("mail")}>Email</label>
        <input id={id("mail")} data-field="email" name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} placeholder="tu@email.com…" required value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? id("e-mail") : undefined} />
        {errors.email && <p className="err" id={id("e-mail")}>{errors.email}</p>}
      </div>

      <div className="field">
        <label className="check">
          <input type="checkbox" name="mascotas" checked={mascotas} onChange={(e) => { setMascotas(e.target.checked); if (!e.target.checked) setMascotasDetalle(""); }} />
          <span>Viajamos con mascotas</span>
        </label>
        {mascotas && (
          <input name="mascotas_detalle" type="text" autoComplete="off" aria-label="Qué mascota llevás" placeholder="Ej. un perro chico…" maxLength={150} value={mascotasDetalle} onChange={(e) => setMascotasDetalle(e.target.value)} />
        )}
      </div>

      <div className="field">
        <label htmlFor={id("motivo")}>Motivo del viaje</label>
        <select id={id("motivo")} name="motivo" value={motivo} onChange={(e) => setMotivo(e.target.value)}>
          {REASONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>

      <div className="field">
        <label htmlFor={id("notas")}>Notas</label>
        <textarea id={id("notas")} name="notas" rows={3} maxLength={1000} autoComplete="off" placeholder="Ej. llegamos de noche…" value={notas} onChange={(e) => setNotas(e.target.value)} />
      </div>

      <button type="submit" className="btn btn-primary btn-lg form-submit" disabled={sending}>
        {live ? (sending ? "Enviando…" : "Enviar solicitud de reserva") : "Enviar consulta por WhatsApp"}
      </button>
      <p className="hint center">No se cobra nada ahora. Te responden con la disponibilidad.</p>
      <div role="status" aria-live="polite">
        {submitError && <p className="err center">{submitError} <a href={sent} target="_blank" rel="noopener">Escribir por WhatsApp</a></p>}
        {done && <p className="note center">Solicitud enviada. También podés <a href={sent} target="_blank" rel="noopener">avisar por WhatsApp</a>.</p>}
        {!live && sent && <p className="note center">Se abrió WhatsApp con tu consulta. Si no se abrió, <a href={sent} target="_blank" rel="noopener">tocá acá</a>.</p>}
      </div>
    </form>
  );
}
