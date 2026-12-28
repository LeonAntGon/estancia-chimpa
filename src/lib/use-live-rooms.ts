"use client";

import { useEffect, useState } from "react";
import { mergeRooms, type LiveRoom } from "./rooms";
import { getCabanas } from "./zentt";

// Un solo pedido por visita, compartido entre las secciones de la página.
let request: Promise<LiveRoom[]> | undefined;

/**
 * La web es estática: las fotos, la capacidad y el WhatsApp del panel de Zentt se piden al abrirla,
 * así un cambio en el panel aparece sin volver a publicar. Si Zentt no responde quedan los datos del build.
 */
export function useLiveRooms(initial: LiveRoom[]): LiveRoom[] {
  const [rooms, setRooms] = useState(initial);
  useEffect(() => {
    let active = true;
    request ??= getCabanas().then(mergeRooms);
    request.then((next) => active && setRooms(next), () => { request = undefined; });
    return () => { active = false; };
  }, []);
  return rooms;
}
