import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

/**
 * URL paths under /docs for every page in content/docs (same rules as src/lib/content.ts:
 * `NN-` prefixes dropped, `_` and `.` entries skipped).
 */
function docPaths(dir = path.join(process.cwd(), "content", "docs"), prefix = ""): string[] {
  const strip = (name: string) => name.replace(/^\d+-/, "").replace(/\.md$/, "");
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith("_") && !e.name.startsWith("."))
    .flatMap((e) => {
      if (e.isDirectory()) return docPaths(path.join(dir, e.name), `${prefix}${strip(e.name)}/`);
      return e.name.endsWith(".md") ? [prefix + strip(e.name)] : [];
    });
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // React recommends the compiler for all apps (see react.dev); needs babel-plugin-react-compiler.
  reactCompiler: true,
  turbopack: {
    // A stray lockfile in a parent folder would otherwise be picked as the root.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Markdown sources are read at request time for any page not prerendered.
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
  },
  async redirects() {
    return [
      { source: "/", destination: "/docs/get-started/introduction", permanent: false },
      { source: "/docs", destination: "/docs/get-started/introduction", permanent: false },
    ];
  },
  async rewrites() {
    const known = docPaths().map(escape).join("|");
    return [
      { source: "/docs/:path(.+)\\.md", destination: "/md/:path" },
      // Send unknown /docs paths to a path with no route, so they get a real 404 status.
      // Otherwise Cache Components streams the shell with a 200 before notFound() runs
      // (node_modules/next/dist/docs/app/guides/streaming.md, "Status codes").
      { source: `/docs/:path((?!(?:${known})$).+)`, destination: "/docs-not-found" },
    ];
  },
};

export default nextConfig;
