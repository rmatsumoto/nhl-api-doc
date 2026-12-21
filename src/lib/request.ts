/** Request helpers shared by server pages and the client Try-it panel. Keep free of server imports. */

export const BASES = {
  web: "https://api-web.nhle.com",
  stats: "https://api.nhle.com/stats/rest",
} as const;

export type Values = Record<string, string>;

export function pathParamNames(template: string): string[] {
  return [...template.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);
}

export function fillPath(template: string, values: Values): string {
  return template.replaceAll(/\{([^}]+)\}/g, (_, name: string) => encodeURIComponent(values[name] ?? `{${name}}`));
}

export function queryString(query: { name: string }[], values: Values): string {
  const qs = new URLSearchParams();
  for (const q of query) {
    const v = values[q.name];
    if (v !== undefined && v !== "") qs.set(q.name, v);
  }
  const s = qs.toString().replaceAll("+", "%20");
  return s ? `?${s}` : "";
}

/** Absolute NHL URL for a path template, path values and query values. */
export function buildUrl(api: keyof typeof BASES, template: string, query: { name: string }[], values: Values) {
  return BASES[api] + fillPath(template, values) + queryString(query, values);
}

export function snippets(url: string, followsRedirect: boolean) {
  const l = followsRedirect ? "-L " : "";
  return {
    curl: `curl ${l}"${url}"`,
    javascript: `const res = await fetch("${url}");\nconst data = await res.json();`,
    python: `import requests\n\ndata = requests.get(\n    "${url}",\n    timeout=10,\n).json()`,
  };
}

export const isNowPath = (template: string) => /\/(now|current)\/?$/.test(template);
