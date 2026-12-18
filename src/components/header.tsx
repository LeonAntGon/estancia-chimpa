"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { Close, Menu } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-in">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/img/isotipo.png" alt="" width={34} height={45} priority />
          <span translate="no">Estancia Chimpá</span>
        </Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen((v) => !v)}>
          {open ? <Close /> : <Menu />}
        </button>
        <nav id="menu" className={`nav${open ? " is-open" : ""}`} aria-label="Principal">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <Link className="btn btn-primary" href="/#reservar" onClick={() => setOpen(false)}>Consultar disponibilidad</Link>
        </nav>
      </div>
    </header>
  );
}
