import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { sitemapRoutes } from "@/seo/structured-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
