import "server-only";
import { type Doc, getAllDocs, getNavigation, SITE } from "./content";
import { BASES, isNowPath } from "./request";

const cell = (s: string) => s.replaceAll("|", "\\|").replaceAll("\n", " ");

function endpointMarkdown(doc: Doc): string {
  const ep = doc.endpoint!;
  const base = BASES[ep.api];
  const out: string[] = [];
  out.push(
    `**API:** ${ep.api === "web" ? "Web API" : "Stats API"} (\`${base}\`)  `,
    `**Status:** ${ep.status} (checked ${ep.verified})`,
    "",
    "## Endpoints",
    "",
  );
  for (const f of ep.endpoints) out.push(`- ${f.label}: \`GET ${f.path}\``);
  out.push("");
  for (const where of ["path", "query"] as const) {
    const ps = ep.params.filter((p) => p.in === where);
    if (!ps.length) continue;
    out.push(
      `## ${where === "path" ? "Path" : "Query"} parameters`,
      "",
      "| Name | Type | Required | Description | Values | Example |",
      "| --- | --- | --- | --- | --- | --- |",
    );
    for (const p of ps) {
      const values = p.enum?.map((e) => `\`${e.value}\` (${e.label})`).join(", ") ?? "";
      const ex = p.example === undefined || p.example === null ? "" : `\`${p.example}\``;
      out.push(`| \`${p.name}\` | ${p.type} | ${p.required ? "yes" : "no"} | ${cell(p.description)} | ${cell(values)} | ${cell(ex)} |`);
    }
    out.push("");
  }
  out.push("## Example request", "");
  for (const f of ep.endpoints) {
    out.push("```bash", `curl ${isNowPath(f.path) ? "-L " : ""}"${base}${f.example}"`, "```");
  }
  out.push("");
  if (ep.upstreamChanges.length) {
    out.push("## Changes from upstream", "", ...ep.upstreamChanges.map((c) => `- ${c}`), "");
  }
  return out.join("\n");
}

export function changesMarkdown(): string {
  const out: string[] = ["## Endpoint status and changes", ""];
  for (const d of getAllDocs()) {
    if (!d.endpoint) continue;
    const { status, upstreamChanges } = d.endpoint;
    if (status === "working" && !upstreamChanges.length) continue;
    out.push(`### [${d.title}](${d.url})`, "");
    if (status !== "working") out.push(`- **Status:** ${status}`);
    out.push(...upstreamChanges.map((c) => `- ${c}`), "");
  }
  return out.join("\n");
}

/** A page rendered as standalone Markdown (for .md URLs, Copy page and llms-full.txt). */
export function docToMarkdown(doc: Doc, origin = ""): string {
  const parts = [`# ${doc.title}`, "", doc.description, ""];
  if (doc.endpoint) parts.push(endpointMarkdown(doc));
  if (doc.body) parts.push(doc.body, "");
  if (doc.teams) {
    const rows = doc.teams.map((t) => `| ${t.name} | \`${t.abbrev}\` | ${t.id} |`);
    parts.push("## Team IDs", "", "| Team | Abbrev | ID |", "| --- | --- | --- |", ...rows, "");
  }
  if (doc.generated === "changes") parts.push(changesMarkdown());
  // Make site-relative links absolute so the Markdown works outside this site.
  return parts.join("\n").replaceAll("](/", `](${origin}/`).trim() + "\n";
}

export function llmsTxt(origin: string): string {
  const out = [
    `# ${SITE.name}`,
    "",
    "> Unofficial, verified reference for the public NHL APIs (api-web.nhle.com and api.nhle.com/stats/rest), including NHL Edge tracking data. Fork and extension of Zmalski/NHL-API-Reference. No auth; all endpoints are GET and return JSON.",
    "",
    `Full text: ${origin}/llms-full.txt`,
    "",
  ];
  for (const g of getNavigation()) {
    out.push(`## ${g.title}`, "");
    const line = (d: Doc) => {
      const sig = d.endpoint ? ` \`GET ${d.endpoint.endpoints[0].path}\`` : "";
      return `- [${d.title}](${origin}${d.url}.md):${sig} ${d.description}`;
    };
    out.push(...g.pages.map(line));
    for (const s of g.subgroups) out.push(...s.pages.map(line));
    out.push("");
  }
  return out.join("\n");
}

export function llmsFullTxt(origin: string): string {
  const header = `# ${SITE.name}\n\nSource: ${origin} · Repository: ${SITE.repo} · Upstream: ${SITE.upstream}\n`;
  return [header, ...getAllDocs().map((d) => `<!-- ${origin}${d.url} -->\n` + docToMarkdown(d, origin))].join("\n---\n\n");
}
