import type { NextConfig } from "next";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { brotliCompress } from "node:zlib";
import { indexingEnabled } from "./src/config/search";

const compressChunk = promisify(brotliCompress);
// Self-hosted next start serves gzip by default. Precompress immutable chunks
// once, leaving Next's original assets intact for clients without Brotli.
const compressedAssets = process.env.NODE_ENV === "production" && !process.env.VERCEL
  ? ["css", "js"].map(ext => ({
      source: `/_next/static/chunks/:file.${ext}`,
      has: [{ type: "header" as const, key: "accept-encoding", value: "(?:.*,[ ]*)?br(?:[ ]*,.*)?" }],
      ext,
    }))
  : [];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512, 544],
    qualities: [65, 75],
  },
  experimental: {
    // Bundle small client modules together without pulling in the lazy 3D scenes.
    turbopackChunking: {
      minChunkSize: 160000,
      maxMergeChunkSize: 160000,
      maxChunkSize: 480000,
      maxChunkCountPerGroup: 3,
    },
    serverActions: { bodySizeLimit: "32kb" },
  },
  async redirects() {
    return [
      { source: "/for-schools", destination: "/for-institutions", permanent: true },
      { source: "/programs/stem", destination: "/programs/electronics", permanent: true },
    ];
  },
  compiler: {
    async runAfterProductionCompile({ distDir }) {
      if (!compressedAssets.length) return;
      const dir = join(distDir, "static", "chunks");
      await Promise.all((await readdir(dir)).filter(file => /\.(css|js)$/.test(file)).map(async file => {
        const path = join(dir, file);
        await writeFile(path + ".br", await compressChunk(await readFile(path)));
      }));
    },
  },
  async rewrites() {
    return {
      beforeFiles: compressedAssets.map(({ source, has, ext }) => ({
        source, has, destination: `/_next/static/chunks/:file.${ext}.br`,
      })),
    };
  },
  async headers() {
    return [...compressedAssets.map(({ source, has, ext }) => ({
      source, has, headers: [
        { key: "Content-Encoding", value: "br" },
        { key: "Content-Type", value: ext === "js" ? "application/javascript" : "text/css" },
        { key: "Vary", value: "Accept-Encoding" },
      ],
    })), {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ...(!indexingEnabled ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
