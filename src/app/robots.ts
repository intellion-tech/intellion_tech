import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/config/search";

export default function robots(): MetadataRoute.Robots {
  // Crawlers need access to read the noindex directives on non-public builds.
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(indexingEnabled && { sitemap: siteUrl("/sitemap.xml") }),
  };
}
