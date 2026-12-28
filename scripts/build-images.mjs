// Crea public/img/w/<foto>-<ancho>.webp para cada ancho de image-widths.json. Corre solo antes de dev y build.
import { mkdir, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const src = "public/img";
const out = "public/img/w";
const { imageSizes, deviceSizes } = JSON.parse(await readFile("image-widths.json", "utf8"));
await mkdir(out, { recursive: true });

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0);
let made = 0;
for (const file of (await readdir(src)).filter((f) => /\.(webp|png)$/.test(f))) {
  const input = path.join(src, file);
  const since = await modified(input);
  await Promise.all([...imageSizes, ...deviceSizes].map(async (width) => {
    const output = path.join(out, `${path.parse(file).name}-${width}.webp`);
    if ((await modified(output)) >= since) return;
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 70 }).toFile(output);
    made++;
  }));
}
console.log(`${made} imágenes generadas`);
