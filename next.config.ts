import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El CSS va dentro del HTML: una petición menos antes de dibujar.
  experimental: { inlineCss: true },
  images: {
    formats: ["image/webp"],
    qualities: [65, 75],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // Fotos que los dueños suben desde el panel de Zentt (Supabase Storage).
    remotePatterns: [{ protocol: "https", hostname: "wffatjhzmipogtmidgtk.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
};

export default nextConfig;
