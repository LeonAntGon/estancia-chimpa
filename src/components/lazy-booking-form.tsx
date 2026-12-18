"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import type { BookingForm as Form } from "./booking-form";

const placeholder = <p role="status">Cargando el formulario…</p>;
const BookingForm = dynamic(() => import("./booking-form").then((m) => m.BookingForm), { ssr: false, loading: () => placeholder });

/** El formulario (con la librería de teléfonos) se descarga recién cuando la visita se acerca. */
export function LazyBookingForm(props: ComponentProps<typeof Form>) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "1200px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return <div ref={ref} className="form-slot">{near ? <BookingForm {...props} /> : placeholder}</div>;
}
