import type { NextConfig } from "next";
import widths from "./image-widths.json";

const nextConfig: NextConfig = {
  // Sitio estático en out/: Cloudflare lo sirve como archivos, sin servidor.
  output: "export",
  // El CSS va dentro del HTML: una petición menos antes de dibujar.
  experimental: { inlineCss: true },
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", ...widths },
};

export default nextConfig;
