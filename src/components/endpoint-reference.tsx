import type { Endpoint, Param } from "@/lib/content";
import { BASES } from "@/lib/request";

const STATUS = {
  working: { label: "Working", cls: "text-ok", dot: "bg-ok" },
  partial: { label: "Partly working", cls: "text-warn", dot: "bg-warn" },
  unavailable: { label: "Unavailable", cls: "text-bad", dot: "bg-bad" },
} as const;

function PathWithParams({ path }: { path: string }) {
  return (
    <>
      {path.split(/(\{[^}]+\})/g).map((part, i) =>
        part.startsWith("{") ? (
          <span key={i} className="text-accent">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function EndpointHeader({ endpoint }: { endpoint: Endpoint }) {
  const s = STATUS[endpoint.status];
  return (
    <div className="space-y-2">
      {endpoint.endpoints.map((f) => (
        <div key={f.path} className="flex items-center gap-3 rounded-xl border border-border bg-bg-subtle px-3 py-2.5">
          <span className="rounded-md bg-ok/15 px-2 py-0.5 font-mono text-[11px] font-bold text-ok">{endpoint.method}</span>
          <code className="min-w-0 flex-1 font-mono text-[13px] break-all text-fg">
            <span className="text-fg-subtle">{BASES[endpoint.api].replace("https://", "")}</span>
            <PathWithParams path={f.path} />
          </code>
          {endpoint.endpoints.length > 1 && <span className="shrink-0 text-xs text-fg-subtle">{f.label}</span>}
        </div>
      ))}
      <p className={`flex items-center gap-2 text-xs ${s.cls}`}>
        <span className={`inline-block size-1.5 rounded-full ${s.dot}`} />
        {s.label}
        <span className="text-fg-subtle">· last checked {endpoint.verified}</span>
      </p>
    </div>
  );
}

function ParamRow({ p }: { p: Param }) {
  return (
    <li className="border-b border-border py-4 last:border-0">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <code className="font-mono text-[13.5px] font-semibold text-fg">{p.name}</code>
        <span className="font-mono text-xs text-fg-subtle">{p.type}</span>
        {p.required ? (
          <span className="rounded-sm bg-bad/10 px-1.5 text-[11px] font-medium text-bad">required</span>
        ) : (
          <span className="text-[11px] text-fg-subtle">optional</span>
        )}
      </div>
      <p className="mt-1.5 text-[14px] leading-relaxed text-fg-muted" dangerouslySetInnerHTML={{ __html: inlineCode(p.description) }} />
      {p.enum && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {p.enum.map((e) => (
            <li key={e.value} className="rounded-md border border-border bg-bg-subtle px-2 py-0.5 text-xs">
              <code className="font-mono text-fg">{e.value}</code>
              <span className="text-fg-subtle"> · {e.label}</span>
            </li>
          ))}
        </ul>
      )}
      {p.example !== undefined && p.example !== null && !p.enum && (
        <p className="mt-1.5 text-xs text-fg-subtle">
          Example: <code className="font-mono text-fg-muted">{String(p.example)}</code>
        </p>
      )}
    </li>
  );
}

/** Minimal inline Markdown for parameter descriptions: `code` and [links](url). Input is our own content. */
function inlineCode(s: string) {
  const esc = s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return esc
    .replaceAll(/`([^`]+)`/g, '<code class="rounded bg-bg-muted px-1 font-mono text-[0.85em] text-fg">$1</code>')
    .replaceAll(/\[([^\]]+)\]\(([^)]+)\)/g, '<a class="font-medium text-fg underline decoration-accent underline-offset-2" href="$2">$1</a>');
}

export function ParamsTable({ endpoint }: { endpoint: Endpoint }) {
  const groups = [
    { title: "Path parameters", items: endpoint.params.filter((p) => p.in === "path") },
    { title: "Query parameters", items: endpoint.params.filter((p) => p.in === "query") },
  ].filter((g) => g.items.length);
  if (!groups.length) return null;
  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <section key={g.title}>
          <h2 id={g.title.toLowerCase().replaceAll(/\s+/g, "-")} className="scroll-mt-24 border-b border-border pb-2 text-lg font-semibold">
            {g.title}
          </h2>
          <ul>
            {g.items.map((p) => (
              <ParamRow key={p.name} p={p} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function UpstreamChanges({ changes }: { changes: string[] }) {
  if (!changes.length) return null;
  return (
    <aside className="callout border-l-accent" aria-label="Changes from upstream">
      <p className="text-[13px] font-semibold text-fg">Changed from upstream</p>
      <ul className="list-disc pl-5 text-[13.5px] leading-relaxed text-fg-muted">
        {changes.map((c) => (
          <li key={c} dangerouslySetInnerHTML={{ __html: inlineCode(c) }} />
        ))}
      </ul>
    </aside>
  );
}
