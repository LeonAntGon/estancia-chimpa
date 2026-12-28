# Para confirmar con la estancia

- **Fotos de la carpeta "imagenes de google maps".** Están publicadas. Confirmar que son de la estancia o que hay
  permiso de quien las sacó (la de la cabalgata no se publica).
- **Baño privado.** El dato solo lo dice de La Esperanza; las demás no lo mencionan.
- **Cabalgatas.** Aparecen en una reseña y en una foto; no se ofrecen como servicio hasta confirmarlo.
- **"Desde 1896".** Figura en el logo; confirmar que se lee bien ese año.
- **Precios, horarios de ingreso y egreso, mascotas.** No hay datos; no se publicó nada.
- **Logo.** El archivo es de 150 px: se amplió y se le quitó el fondo. No se vectorizó porque el texto fino se deforma.
  Pedir el original (AI, SVG o PNG grande).
- **Precios en Zentt.** Las habitaciones se dan de alta en $0 ("a consultar"); se cargan desde el panel. La web no muestra precios.
- **Dominio propio.** Al definirlo: `NEXT_PUBLIC_SITE_URL` en Cloudflare, `CORS_ALLOWED_ORIGINS` en Render y `EXTERNAL_SITES`
  en `saas/web/frontend/lib/publicSite.ts` (para que el panel enlace a esta web).
