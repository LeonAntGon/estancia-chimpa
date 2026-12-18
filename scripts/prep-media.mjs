// Genera public/img, el logo sin fondo y src/data/photo-sizes.json a partir de la carpeta del cliente.
// Uso: node scripts/prep-media.mjs ".."
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const src = process.argv[2] ?? "..";
const out = "public/img";
await mkdir(out, { recursive: true });
const sizes = {};

const slug = (s) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/\.[a-z]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const folders = (await readdir(src, { withFileTypes: true })).filter((d) => d.isDirectory() && /^(\d\d_|imagenes)/.test(d.name));
for (const { name: folder } of folders) {
  for (const file of await readdir(path.join(src, folder))) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    // La cabalgata muestra personas reconocibles: no se publica.
    if (folder.startsWith("imagenes") && file === "caballos.jpg") continue;
    const name = folder.startsWith("imagenes") ? `maps-${slug(file)}` : slug(file.replace(/^\d\d_/, `${folder.slice(0, 2)}-`));
    const info = await sharp(path.join(src, folder, file))
      .rotate()
      .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(out, `${name}.webp`));
    sizes[name] = { w: info.width, h: info.height };
  }
}
await writeFile("src/data/photo-sizes.json", JSON.stringify(sizes, null, 1));

// Logo: el original es un JPG de 150 px con fondo blanco. La tinta es de un solo color,
// así que la oscuridad de cada píxel pasa a ser su opacidad. Se amplía 6x antes de recortar el fondo.
const SIDE = 900;
const { data } = await sharp(path.join(src, "logo.jpg"))
  .greyscale()
  .resize(SIDE, SIDE, { kernel: "lanczos3" })
  .sharpen({ sigma: 2.2 })
  .raw()
  .toBuffer({ resolveWithObject: true });
const channels = data.length / (SIDE * SIDE);
const alpha = Buffer.alloc(SIDE * SIDE);
for (let i = 0; i < alpha.length; i++) {
  const ink = (238 - data[i * channels]) / (238 - 105);
  const a = Math.min(1, Math.max(0, ink));
  alpha[i] = Math.round(255 * a * a * (3 - 2 * a));
}
const tinted = async ([r, g, b]) => {
  const rgba = Buffer.alloc(SIDE * SIDE * 4);
  for (let i = 0; i < alpha.length; i++) rgba.set([r, g, b, alpha[i]], i * 4);
  return sharp(rgba, { raw: { width: SIDE, height: SIDE, channels: 4 } }).png().toBuffer();
};
const brown = await tinted([74, 56, 49]);
const cal = await tinted([247, 244, 238]);
await sharp(brown).trim().png().toFile("public/img/logo.png");
await sharp(cal).trim().png().toFile("public/img/logo-cal.png");
// Solo el isotipo (la llama), para el encabezado y el ícono.
const mark = await sharp(brown).extract({ left: 250, top: 30, width: 400, height: 432 }).png().toBuffer();
await sharp(mark).trim().png().toFile("public/img/isotipo.png");
const icon = await sharp(mark).trim().resize(400, 400, { fit: "inside" }).png().toBuffer();
const square = (size) =>
  sharp({ create: { width: 512, height: 512, channels: 4, background: "#f6f5f1" } })
    .composite([{ input: icon }])
    .png()
    .toBuffer()
    .then((b) => sharp(b).resize(size, size));
await (await square(256)).toFile("src/app/icon.png");
await (await square(180)).toFile("src/app/apple-icon.png");
await sharp(path.join(out, "maps-1.webp")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 84 }).toFile("src/app/opengraph-image.jpg");
console.log(Object.keys(sizes).length, "fotos");
