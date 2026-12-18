"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { addDays, addMonths, formatLongDate, formatMonth, nightsBetween, todayIso, weekdayIndex } from "@/lib/dates";
import { ArrowLeft, ArrowRight } from "./icons";

const WEEKDAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];

type Props = {
  from: string;
  to: string;
  onChange: (range: { from: string; to: string }) => void;
  /** Noches (YYYY-MM-DD) que ya no están disponibles. */
  blocked?: Set<string>;
};

/** Un solo calendario para elegir llegada y salida. Se navega con mouse, touch o flechas. */
export function RangeCalendar({ from, to, onChange, blocked }: Props) {
  const today = todayIso();
  const [month, setMonth] = useState((from || today).slice(0, 7));
  const [cursor, setCursor] = useState(from || today);
  const [hover, setHover] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${cursor}"]`)?.focus();
  }, [cursor]);

  const isBlocked = (day: string) => Boolean(blocked?.has(day));
  /** ¿Se puede dormir desde `start` hasta la mañana de `end` sin cruzar una noche ocupada? */
  const rangeFree = (start: string, end: string) => {
    for (let d = start; d < end; d = addDays(d, 1)) if (isBlocked(d)) return false;
    return true;
  };

  const first = `${month}-01`;
  const length = nightsBetween(first, `${addMonths(month, 1)}-01`);
  const days = useMemo(() => Array.from({ length }, (_, i) => addDays(first, i)), [first, length]);
  const choosingEnd = Boolean(from && !to);
  const preview = to || (choosingEnd && hover > from && rangeFree(from, hover) ? hover : "");
  const nights = nightsBetween(from, to);
  const tabbable = days.includes(cursor) && cursor >= today ? cursor : days.find((d) => d >= today);

  /** Un día se puede tocar si es futuro y, o es una noche libre, o cierra una estadía válida. */
  const selectable = (day: string) => {
    if (day < today) return false;
    if (choosingEnd && day > from) return rangeFree(from, day);
    return !isBlocked(day);
  };

  const pick = (day: string) => {
    if (!selectable(day)) return;
    setCursor(day);
    if (choosingEnd && day > from) onChange({ from, to: day });
    else onChange({ from: day, to: "" });
  };

  const goTo = (next: string) => {
    setMonth(next);
    setCursor(next === today.slice(0, 7) ? today : `${next}-01`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = addDays(cursor, step);
    if (next < today) return;
    moveFocus.current = true;
    setMonth(next.slice(0, 7));
    setCursor(next);
  };

  const canGoBack = month > today.slice(0, 7);

  return (
    <div className="cal" onMouseLeave={() => setHover("")}>
      <div className="cal-head">
        <button type="button" className="cal-nav" onClick={() => goTo(addMonths(month, -1))} disabled={!canGoBack} aria-label="Mes anterior">
          <ArrowLeft width={16} height={16} />
        </button>
        <p className="cal-month" aria-live="polite">{formatMonth(month)}</p>
        <button type="button" className="cal-nav" onClick={() => goTo(addMonths(month, 1))} aria-label="Mes siguiente">
          <ArrowRight width={16} height={16} />
        </button>
      </div>

      <div className="cal-grid cal-weekdays" aria-hidden="true">
        {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
      </div>

      <div className="cal-grid" ref={grid} role="grid" aria-label={formatMonth(month)} onKeyDown={onKeyDown}>
        {days.map((day, i) => {
          const past = day < today;
          const taken = isBlocked(day);
          const ok = selectable(day);
          const isFrom = day === from;
          const isTo = day === to;
          const inside = Boolean(from && preview && day > from && day < preview);
          const isPreviewEnd = !to && day === preview;
          const cls = [
            "cal-day",
            isFrom && "is-from",
            (isTo || isPreviewEnd) && "is-to",
            inside && "is-inside",
            isFrom && preview && "has-range",
            day === today && "is-today",
            taken && "is-taken",
            past && "is-past",
          ].filter(Boolean).join(" ");
          return (
            <div key={day} role="gridcell" className={cls} style={i === 0 ? { gridColumnStart: weekdayIndex(day) + 1 } : undefined}>
              <button
                type="button"
                data-day={day}
                tabIndex={day === tabbable ? 0 : -1}
                disabled={!ok && !isFrom && !isTo}
                aria-disabled={!ok}
                aria-pressed={isFrom || isTo}
                aria-label={`${formatLongDate(day)}${taken ? ", no disponible" : ""}${isFrom ? ", llegada" : ""}${isTo ? ", salida" : ""}`}
                onClick={() => pick(day)}
                onMouseEnter={() => setHover(day)}
                onFocus={() => setCursor(day)}
              >
                {Number(day.slice(8))}
              </button>
            </div>
          );
        })}
      </div>

      <p className="cal-legend" aria-hidden="true">
        <span><i className="dot dot-sel" /> Tu selección</span>
        {blocked && blocked.size > 0 && <span><i className="dot dot-taken" /> No disponible</span>}
        <span className="cal-hint">{!from ? "Elegí tu día de llegada" : !to ? "Ahora elegí tu día de salida" : `${nights} ${nights === 1 ? "noche" : "noches"}`}</span>
      </p>
    </div>
  );
}
