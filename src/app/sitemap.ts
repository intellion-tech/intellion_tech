import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/config/search";
import { pagePaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexingEnabled ? pagePaths.map(path => ({ url: siteUrl(path) })) : [];
}
