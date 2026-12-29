// The production origin is documented in PROGRESS.md.
const verifiedOrigin = "https://www.intellion.tech";

function readOrigin(value: string | undefined) {
  if (!value) return undefined;
  const url = URL.parse(value);
  if (
    !url ||
    !["https:", "http:"].includes(url.protocol) ||
    url.username || url.password || url.pathname !== "/" || url.search || url.hash
  ) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path or credentials.");
  }
  return url;
}

const configuredOrigin = readOrigin(process.env.NEXT_PUBLIC_SITE_URL);
export const siteOrigin = configuredOrigin?.origin ?? verifiedOrigin;

const vercelEnvironment = process.env.VERCEL_ENV;
const vercelTarget = process.env.VERCEL_TARGET_ENV;

export const indexingEnabled =
  process.env.NODE_ENV === "production" &&
  process.env.SITE_INDEXABLE === "true" &&
  (!vercelEnvironment || vercelEnvironment === "production") &&
  (!vercelTarget || vercelTarget === "production") &&
  (!configuredOrigin || configuredOrigin.protocol === "https:") &&
  (!configuredOrigin || !/^(localhost|127\.|\[|0\.0\.0\.0$)|\.(localhost|local|test|invalid|vercel\.app)$/i.test(configuredOrigin.hostname));

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}
