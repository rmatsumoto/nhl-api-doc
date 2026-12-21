import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";

/**
 * Content model. Every page is a Markdown file under content/docs.
 * Folders and files may carry a `NN-` prefix for ordering; it is dropped from URLs.
 * A folder's `_group.md` holds its sidebar title (and icon for top-level groups).
 */

export const CONTENT_DIR = path.join(process.cwd(), "content", "docs");

export const API_BASES = {
  web: "https://api-web.nhle.com",
  stats: "https://api.nhle.com/stats/rest",
} as const;
export type ApiName = keyof typeof API_BASES;

export interface EnumValue {
  value: string;
  label: string;
}

export interface Param {
  name: string;
  in: "path" | "query";
  type: string;
  required: boolean;
  description: string;
  example?: string | number | boolean;
  enum?: EnumValue[];
}

export interface EndpointForm {
  label: string;
  path: string;
  example: string;
}

export interface Endpoint {
  api: ApiName;
  method: "GET";
  endpoints: EndpointForm[];
  params: Param[];
  status: "working" | "partial" | "unavailable";
  verified: string;
  upstreamChanges: string[];
}

export interface Doc {
  /** URL segments under /docs, e.g. ["nhl-edge", "skaters", "skater-detail"] */
  slug: string[];
  url: string;
  title: string;
  description: string;
  order: number;
  body: string;
  /** Repository-relative path of the source file */
  file: string;
  group: { slug: string; title: string; icon?: string };
  subgroup?: { slug: string; title: string };
  endpoint?: Endpoint;
  generated?: "changes";
}

export interface NavGroup {
  slug: string;
  title: string;
  icon?: string;
  pages: Doc[];
  subgroups: { slug: string; title: string; pages: Doc[] }[];
}

/** Frontmatter as written in the .md files (YAML, so values are loosely typed). */
interface Frontmatter {
  title?: string;
  description?: string;
  order?: number;
  generated?: Doc["generated"];
  // Required on endpoint pages (those with `endpoints`).
  api: ApiName;
  endpoints?: EndpointForm[];
  params?: Param[];
  status: Endpoint["status"];
  verified?: Date | string;
  upstreamChanges?: string[];
}

const stripOrder = (name: string) => name.replace(/^\d+-/, "").replace(/\.md$/, "");

function readGroupMeta(dir: string): { title: string; icon?: string } {
  const file = path.join(dir, "_group.md");
  const fallback = stripOrder(path.basename(dir));
  if (!fs.existsSync(file)) return { title: fallback };
  const { data } = matter(fs.readFileSync(file, "utf8"));
  return { title: String(data.title ?? fallback), icon: data.icon ? String(data.icon) : undefined };
}

function sortedEntries(dir: string) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith("_") && !e.name.startsWith("."))
    .toSorted((a, b) => a.name.localeCompare(b.name));
}

function parseDoc(file: string, group: Doc["group"], subgroup?: Doc["subgroup"]): Doc {
  const raw = fs.readFileSync(file, "utf8");
  const parsed = matter(raw);
  const { content } = parsed;
  const data = parsed.data as Frontmatter;
  const slug = [group.slug, ...(subgroup ? [subgroup.slug] : []), stripOrder(path.basename(file))];
  const doc: Doc = {
    slug,
    url: "/docs/" + slug.join("/"),
    title: String(data.title),
    description: data.description ?? "",
    order: data.order ?? 999,
    body: content.trim(),
    file: path.relative(process.cwd(), file),
    group,
    subgroup,
    generated: data.generated,
  };
  if (Array.isArray(data.endpoints)) {
    doc.endpoint = {
      api: data.api,
      method: "GET",
      endpoints: data.endpoints,
      params: (data.params ?? []).map((p) => ({ ...p, required: Boolean(p.required) })),
      status: data.status,
      verified: data.verified instanceof Date ? data.verified.toISOString().slice(0, 10) : String(data.verified),
      upstreamChanges: data.upstreamChanges ?? [],
    };
  }
  return doc;
}

const byOrder = (a: Doc, b: Doc) => a.order - b.order || a.title.localeCompare(b.title);

/** All navigation groups, in sidebar order. Memoized per request. */
export const getNavigation = cache((): NavGroup[] => {
  return sortedEntries(CONTENT_DIR)
    .filter((e) => e.isDirectory())
    .map((g) => {
      const gDir = path.join(CONTENT_DIR, g.name);
      const meta = readGroupMeta(gDir);
      const group = { slug: stripOrder(g.name), ...meta };
      const entries = sortedEntries(gDir);
      const pages = entries
        .filter((e) => e.isFile() && e.name.endsWith(".md"))
        .map((f) => parseDoc(path.join(gDir, f.name), group))
        .toSorted(byOrder);
      const subgroups = entries
        .filter((e) => e.isDirectory())
        .map((s) => {
          const sDir = path.join(gDir, s.name);
          const sub = { slug: stripOrder(s.name), title: readGroupMeta(sDir).title };
          return {
            ...sub,
            pages: sortedEntries(sDir)
              .filter((e) => e.isFile() && e.name.endsWith(".md"))
              .map((f) => parseDoc(path.join(sDir, f.name), group, sub))
              .toSorted(byOrder),
          };
        });
      return { ...group, pages, subgroups };
    });
});

/** Every page in reading order. */
export const getAllDocs = cache((): Doc[] =>
  getNavigation().flatMap((g) => [...g.pages, ...g.subgroups.flatMap((s) => s.pages)]),
);

export function getDoc(slug: string[]): Doc | undefined {
  const key = slug.join("/");
  return getAllDocs().find((d) => d.slug.join("/") === key);
}

export function getNeighbors(doc: Doc): { prev?: Doc; next?: Doc } {
  const all = getAllDocs();
  const i = all.findIndex((d) => d.url === doc.url);
  return { prev: all[i - 1], next: all[i + 1] };
}

export const SITE = {
  name: "NHL API Reference",
  repo: "https://github.com/rmatsumoto/nhl-api-doc",
  upstream: "https://github.com/Zmalski/NHL-API-Reference",
};
