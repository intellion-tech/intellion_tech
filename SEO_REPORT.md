# Phase 17 — Technical SEO

## Completed work

- Centralized distinct titles, descriptions, canonicals, Open Graph fields and large social cards for all ten canonical pages. The existing verified public origin is `https://www.intellion.tech`.
- Added Organization and WebSite JSON-LD on the homepage, BreadcrumbList on the remaining pages, and Service markup for institutional partnerships and the core AI and robotics programs. Service areas identify Pakistan at country level.
- Added an XML sitemap generated from the same route list as the metadata. Sitemap entries use canonical URLs. There are no artificial modification dates.
- Consolidated public partnership content at `/for-institutions`, retained the responsibilities and FAQ anchors, and carried over useful questions about equipment, activities and getting started. `/for-schools` returns HTTP 308, preserving query strings. Internal links point directly to the canonical content.
- Added a branded 404 with links to Home and Training Programs. It returns HTTP 404 and a noindex directive.
- Refined introductions, link labels and classroom image descriptions. Core headings, descriptions and links render as HTML and are readable without JavaScript or WebGL.
- Created nine 1200 × 630 branded JPEG cards from the project’s existing illustrations, plus a favicon and structured-data logo using the existing wordmark symbol. The privacy policy shares the general brand card.

## Canonical pages

| Route | Search focus |
| --- | --- |
| `/` | AI and robotics training for educational institutions in Pakistan |
| `/about` | Intellion Tech and its practical approach to technology education |
| `/programs` | AI and robotics programs with supporting coding and electronics activities |
| `/programs/ai` | Artificial intelligence education and practical classroom activities |
| `/programs/robotics` | Robotics education, sensors, motors and prototypes |
| `/programs/electronics` | Coding and electronics education |
| `/for-institutions` | Institutional robotics partnerships, facilities and scheduling |
| `/innovation` | Illustrative student robotics projects |
| `/contact` | Institutional enquiries and demonstrations |
| `/privacy` | Enquiry data and browser session information |

## Configuration

Set the following at build time for the public production environment. If the canonical origin changes, supply the verified HTTPS origin with no paths, credentials, query string or fragment.

```dotenv
NEXT_PUBLIC_SITE_URL=https://www.intellion.tech
SITE_INDEXABLE=true
```

`NEXT_PUBLIC_SITE_URL` supplies the canonical and social asset origin. It defaults to the documented production origin. `SITE_INDEXABLE` defaults to disabled. Apply the settings at both build and server start when self-hosting, since Next.js prerenders metadata and the sitemap.

Public production advertises the sitemap in `/robots.txt`. Development, Vercel preview and builds without indexing enabled emit `noindex, nofollow` in metadata and the `X-Robots-Tag` header. They serve an empty sitemap and omit its discovery directive. Robots rules permit crawling so engines can read the noindex directives. Use hosting access controls for private previews. [Google’s noindex documentation](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## Google Search Console handoff

1. Once the phase is published with the production settings, confirm that the apex and any legacy hostnames lead to the canonical HTTPS site. Check that the public canonical page has indexable metadata and that `/robots.txt` advertises the correct sitemap.
2. Open Google Search Console using a company-controlled account and add a **Domain** property for `intellion.tech`. Copy the verification TXT value Google provides into the authoritative DNS zone. After propagation, verify ownership and retain the TXT record. [Verify site ownership](https://support.google.com/webmasters/answer/9008080)
3. In the verified property, submit the production `https://www.intellion.tech/sitemap.xml` in **Sitemaps** when authorized. Check that Google can read it. Use URL Inspection to check the canonical homepage, the core program routes and the institution page. [Sitemaps report](https://support.google.com/webmasters/answer/7451001)

## Verification and remaining work

- The local indexable production build passed. Chrome verified the ten metadata sets, server-rendered headings, JSON-LD syntax, 29 unique internal links including anchors, all nine social images and the favicon. It also checked the 308 and the unknown URL’s 404 status and noindex directive. The sitemap contained exactly the ten canonical URLs.
- A production build with `VERCEL_ENV=preview` and `SITE_INDEXABLE=true` passed the same route checks. All ten pages had noindex metadata and headers, the sitemap was empty, and robots.txt omitted discovery. The local development server also returned the noindex header.
- TypeScript, ESLint and all five isolated enquiry tests passed.
- Confirm service coverage in Islamabad and Rawalpindi before making city-specific claims. The current content and structured data use the confirmed country-level service area.
- Search Console ownership verification, external sitemap submission and production-domain checks for the Phase 17 build are pending.
