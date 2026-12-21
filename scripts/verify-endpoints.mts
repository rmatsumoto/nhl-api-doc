/**
 * Calls every endpoint example in content/docs against the live NHL APIs and reports the result.
 *
 *   npm run verify            # report only
 *   npm run verify -- --write # also update `status` and `verified` in each file's frontmatter
 *
 * Requests are spaced out because api-web.nhle.com is rate-limited.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BASES: Record<string, string> = {
  web: "https://api-web.nhle.com",
  stats: "https://api.nhle.com/stats/rest",
};
const DELAY_MS = 400;
const write = process.argv.includes("--write");
const today = new Date().toISOString().slice(0, 10);

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return e.name.endsWith(".md") && !e.name.startsWith("_") ? [p] : [];
  });
}

async function check(url: string): Promise<number> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "nhl-api-doc-verifier" }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) return res.status;
    await res.json();
    return 200;
  } catch {
    return 0;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const files = walk(path.join(process.cwd(), "content", "docs"));
let failed = 0;
for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  const data = matter(raw).data as { api: string; endpoints?: unknown };
  if (!Array.isArray(data.endpoints)) continue;
  const results: number[] = [];
  for (const ep of data.endpoints as { example: string }[]) {
    const code = await check(BASES[data.api] + ep.example);
    results.push(code);
    console.log(`${code === 200 ? "ok  " : "FAIL"} ${code} ${data.api} ${ep.example}`);
    await sleep(DELAY_MS);
  }
  const status = results.every((c) => c === 200) ? "working" : results.includes(200) ? "partial" : "unavailable";
  if (status !== "working") failed++;
  if (write) {
    // Edit the two lines in place so the rest of the file keeps its formatting.
    const updated = raw
      .replace(/^status: .*$/m, `status: "${status}"`)
      .replace(/^verified: .*$/m, `verified: "${today}"`);
    if (updated !== raw) fs.writeFileSync(file, updated);
  }
}
console.log(`\n${failed} page(s) not fully working.${write ? " Frontmatter updated." : ""}`);
