import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    // Fotos que los dueños suben desde el panel de Zentt (Supabase Storage).
    remotePatterns: [{ protocol: "https", hostname: "wffatjhzmipogtmidgtk.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
};

export default nextConfig;
