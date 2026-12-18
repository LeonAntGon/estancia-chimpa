# estancia-chimpa

Web de Estancia Chimpá.

Next.js (App Router, TypeScript, CSS propio). Casa de campo en Cafayate, Salta.

```bash
npm install
npm run dev               # http://localhost:3000
npm run build && npm start
```

- **Textos y datos:** `src/data/` (`site.ts` contacto, `rooms.ts` habitaciones, `reviews.ts` reseñas, `photos.ts` galerías).
- **Fotos y logo:** `node scripts/prep-media.mjs ..` los regenera desde las carpetas del cliente.
- **Variables:** ver `.env.example`.
- **Pendientes del cliente:** `PENDIENTES.md`.
- **Skills de frontend usadas:** `.claude/skills/` (React de Vercel y web-quality de Addy Osmani).

## Cómo se acopla a Zentt

Mismo contrato que La Norita y Luz de Cielo (`src/lib/zentt.ts`, `src/lib/zentt-server.ts`). Hoy el negocio no existe en
Zentt y la web funciona sola. Para conectarla:

1. Crear el negocio con slug público `estanciachimpa`.
2. Crear una "cabaña" por habitación, con estos slugs y capacidades:
   `la-esperanza` (2), `los-frutales` (3), `el-martillo` (4), `las-canitas` (5), `la-cortada` (3).
3. Agregar el dominio de la web a `CORS_ALLOWED_ORIGINS` en el backend.

Al hacerlo, el formulario muestra el calendario real y envía la solicitud al sistema, y las fotos subidas en el panel
reemplazan a las del código (la web se actualiza en alrededor de un minuto).
