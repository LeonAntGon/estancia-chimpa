# estancia-chimpa

Web de Estancia Chimpa, acoplada a Zentt. Casa de campo en Cafayate, Salta.

Next.js (App Router, TypeScript, CSS propio), exportada como sitio estático y servida por Cloudflare Workers.

```bash
npm install
npm run dev                        # http://localhost:3000
npm run build && npm run preview   # como en Cloudflare: http://localhost:8787
```

- **Textos y datos:** `src/data/` (`site.ts` contacto, `rooms.ts` habitaciones, `reviews.ts` reseñas, `photos.ts` galerías).
- **Fotos y logo:** `node scripts/prep-media.mjs "../estancia chimpa material"` los regenera desde las carpetas del cliente.
  Los tamaños para cada pantalla (`public/img/w`, no se suben a git) los crea `scripts/build-images.mjs` antes de cada build.
- **Variables:** ver `.env.example`.
- **Pendientes del cliente:** `PENDIENTES.md`.
- **Skills de frontend usadas:** `.claude/skills/` (React de Vercel y web-quality de Addy Osmani).

## Deploy en Cloudflare

Una sola vez, en el panel de Cloudflare: **Workers & Pages → Create → Import a repository →** `LeonAntGon/estancia-chimpa`.

| Campo | Valor |
|---|---|
| Project name | `estancia-chimpa` (tiene que coincidir con `wrangler.jsonc`) |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variable | Ninguna por ahora. Con dominio propio: `NEXT_PUBLIC_SITE_URL`, sin barra al final |

Hoy está en https://estancia-chimpa.leotuc.workers.dev (valor por defecto en `src/data/site.ts`).

Desde ahí cada `git push` a `main` publica solo. La URL se graba al compilar: si cambia (por ejemplo, al pasar a dominio
propio) hay que actualizar la variable y volver a desplegar. Sin panel: `npx wrangler login` y `npm run deploy`, con la
variable en `.env.local`.

## Cómo se acopla a Zentt

Mismo contrato que La Norita y Luz de Cielo (`src/lib/zentt.ts`). El navegador habla directo con la API pública:

| Qué | Endpoint |
|---|---|
| Nombre, descripción, capacidad, comodidades, fotos y WhatsApp de cada habitación | `GET /public/estanciachimpa/` |
| Noches ocupadas (reservas confirmadas, Airbnb y Booking) | `GET /public/estanciachimpa/cabana/<slug>/fechas_ocupadas/` |
| Solicitud de reserva (entra como pendiente) | `POST /public/estanciachimpa/cabana/<slug>/reservas/` |

Para activarlo:

1. Dar de alta el negocio, en el backend de Zentt: `python manage.py seed_estancia_chimpa --password "..."`.
   Crea `la-esperanza` (2), `los-frutales` (3), `el-martillo` (4), `las-canitas` (5) y `la-cortada` (3). No cambiar esos slugs.
2. Agregar la URL de la web (sin barra final) a `CORS_ALLOWED_ORIGINS` en Render.

La web detecta la cuenta sola, sin volver a desplegar. Si Zentt no responde o falta alguno de los dos pasos, el formulario
sigue funcionando por WhatsApp. Lo que se edita en el panel reemplaza a lo del código
(`src/data/rooms.ts` y `public/img` quedan de respaldo). Una habitación nueva necesita además su entrada en `src/data/rooms.ts`.

Las fotos iniciales se cargaron con `seed_estancia_chimpa --images-dir <esta carpeta>/public/img`.
