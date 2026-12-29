import { siteUrl } from "@/config/search";
import { siteConfig } from "@/config/site";
import { pages, type PagePath } from "@/lib/seo";

const organizationId = siteUrl("/#organization");
const websiteId = siteUrl("/#website");
const country = { "@type": "Country", name: "Pakistan" };

const services: Partial<Record<PagePath, string>> = {
  "/programs/ai": "Artificial intelligence training for educational institutions",
  "/programs/robotics": "Robotics training for educational institutions",
  "/for-institutions": "Institutional AI and robotics training",
};

export function SearchStructuredData({ path }: { path: PagePath }) {
  const graph: Record<string, unknown>[] = [];
  if (path === "/") {
    graph.push(
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        url: siteUrl("/"),
        logo: siteUrl("/images/social/intellion-mark.png"),
        description: siteConfig.description,
        areaServed: country,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        url: siteUrl("/"),
        inLanguage: "en-PK",
        publisher: { "@id": organizationId },
      },
    );
  } else {
    const trail: PagePath[] = path.startsWith("/programs/") ? ["/", "/programs", path] : ["/", path];
    graph.push({
      "@type": "BreadcrumbList",
      "@id": siteUrl(path + "#breadcrumbs"),
      itemListElement: trail.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: pages[item].label,
        item: siteUrl(item),
      })),
    });
  }

  const service = services[path];
  if (service) {
    graph.push({
      "@type": "Service",
      "@id": siteUrl(path + "#service"),
      name: service,
      serviceType: service,
      url: siteUrl(path),
      description: pages[path].description,
      provider: { "@id": organizationId, "@type": "Organization", name: siteConfig.name, url: siteUrl("/") },
      areaServed: country,
      audience: {
        "@type": "Audience",
        audienceType: "Schools, colleges, universities, educational academies and other educational institutions",
      },
    });
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
