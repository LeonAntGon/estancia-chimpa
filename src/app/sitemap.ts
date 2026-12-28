import type { MetadataRoute } from "next";
import { rooms } from "@/data/rooms";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...rooms.map((r) => `/habitaciones/${r.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
