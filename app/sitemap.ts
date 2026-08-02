import type { MetadataRoute } from "next";
import { gpus } from "@/data/gpus";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/geforce", "/explorer", "/compare", "/technologies", "/shop"];
  return [
    ...routes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date("2026-07-29"),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...gpus.map((gpu) => ({
      url: `${siteUrl}/geforce/${gpu.slug}`,
      lastModified: new Date("2026-07-29"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
