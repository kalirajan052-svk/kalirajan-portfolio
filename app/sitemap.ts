import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/experience", "/projects", "/skills", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date(), priority: p === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: new Date(), priority: 0.7 })),
  ];
}
