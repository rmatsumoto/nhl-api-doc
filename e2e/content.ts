import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * The pages the site should have, read straight from content/docs with the same rules as
 * src/lib/content.ts (NN- prefixes dropped, `_` and `.` entries skipped). Kept separate from
 * the app code on purpose: if the app stops serving a page that exists on disk, tests fail.
 */

export interface ExpectedPage {
  url: string;
  title: string;
  file: string;
  endpoint: boolean;
  /** Endpoint page whose examples fill every path parameter, so "Send request" is enabled. */
  sendable: boolean;
}

interface Frontmatter {
  title?: string;
  endpoints?: { path: string }[];
  params?: { name: string; in: string; example?: unknown }[];
}

/** Mirrors the Try-it panel: path parameters used by the first endpoint form need a value. */
function isSendable(data: Frontmatter): boolean {
  const form = data.endpoints?.[0];
  if (!form) return false;
  const used = new Set([...form.path.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]));
  return (data.params ?? []).every((p) => p.in !== "path" || !used.has(p.name) || (p.example ?? "") !== "");
}

const ROOT = path.join(process.cwd(), "content", "docs");
const strip = (name: string) => name.replace(/^\d+-/, "").replace(/\.md$/, "");

function walk(dir: string, segments: string[]): ExpectedPage[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith("_") && !e.name.startsWith("."))
    .flatMap((e) => {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) return walk(full, [...segments, strip(e.name)]);
      if (!e.name.endsWith(".md")) return [];
      const data = matter(fs.readFileSync(full, "utf8")).data as Frontmatter;
      return [
        {
          url: "/docs/" + [...segments, strip(e.name)].join("/"),
          title: String(data.title),
          file: path.relative(process.cwd(), full),
          endpoint: Array.isArray(data.endpoints),
          sendable: isSendable(data),
        },
      ];
    });
}

export const pages: ExpectedPage[] = walk(ROOT, []);
