const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

const shortFormat = new Intl.DateTimeFormat("es-AR", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const longFormat = new Intl.DateTimeFormat("es-AR", { dateStyle: "full", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric", timeZone: "UTC" });

export const formatDate = (iso: string) => shortFormat.format(toDate(iso));
export const formatLongDate = (iso: string) => longFormat.format(toDate(iso));
/** "2027-01" → "enero de 2027" */
export const formatMonth = (month: string) => monthFormat.format(toDate(`${month}-01`));

export const addMonths = (month: string, count: number) => {
  const date = toDate(`${month}-01`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return date.toISOString().slice(0, 7);
};

/** Posición en una semana que empieza el lunes (0 a 6). */
export const weekdayIndex = (iso: string) => (toDate(iso).getUTCDay() + 6) % 7;

export const nightsBetween = (from: string, to: string) =>
  from && to ? Math.round((+toDate(to) - +toDate(from)) / 86_400_000) : 0;

export const addDays = (iso: string, days: number) =>
  new Date(+toDate(iso) + days * 86_400_000).toISOString().slice(0, 10);

/** Fecha local del visitante en formato YYYY-MM-DD. */
export const todayIso = () => {
  const now = new Date();
  return new Date(+now - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
