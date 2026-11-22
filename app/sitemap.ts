import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

const routes = ["", "/frontend", "/backend", "/ai", "/product", "/projects/lernava", "/projects/ai-company"];
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) => [
    { url: siteUrl + route, changeFrequency: "monthly" as const,
      priority: route ? 0.8 : 1,
      alternates: { languages: { en: siteUrl + route, de: siteUrl + "/de" + route } } },
    { url: siteUrl + "/de" + route, changeFrequency: "monthly" as const,
      priority: route ? 0.8 : 0.95,
      alternates: { languages: { en: siteUrl + route, de: siteUrl + "/de" + route } } },
  ]);
}
