import type { NextConfig } from "next";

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
    return [{ source: "/docs/:path(.+)\\.md", destination: "/md/:path" }];
  },
};

export default nextConfig;
