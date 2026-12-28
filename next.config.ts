import type { NextConfig } from "next";
import widths from "./image-widths.json";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  console.warn("\n⚠ Falta NEXT_PUBLIC_SITE_URL: canonical, sitemap y Open Graph van a apuntar a localhost.\n");
}

const nextConfig: NextConfig = {
  // Sitio estático en out/: Cloudflare lo sirve como archivos, sin servidor.
  output: "export",
  // El CSS va dentro del HTML: una petición menos antes de dibujar.
  experimental: { inlineCss: true },
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", ...widths },
};

export default nextConfig;
