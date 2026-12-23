"use client";

import { useState, useTransition } from "react";
import type { EndpointForm, Param } from "@/lib/content";
import { BASES, fillPath, isNowPath, pathParamNames, queryString, snippets, type Values } from "@/lib/request";
import { CopyButton } from "./copy-button";
import { Icon } from "./icons";

type Lang = "curl" | "javascript" | "python";
const LANGS: { id: Lang; label: string }[] = [
  { id: "curl", label: "cURL" },
  { id: "javascript", label: "JavaScript" },
  { id: "python", label: "Python" },
];
const MAX_SHOWN = 200_000;

interface Result {
  status: number;
  ms: number;
  bytes: number;
  body: string;
  url: string;
}

function initialValues(params: Param[]): Values {
  return Object.fromEntries(params.map((p) => [p.name, p.example === undefined || p.example === null ? "" : String(p.example)]));
}

function pretty(text: string) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

export function Playground({ api, forms, params }: { api: keyof typeof BASES; forms: EndpointForm[]; params: Param[] }) {
  const [formIndex, setFormIndex] = useState(0);
  const [values, setValues] = useState(() => initialValues(params));
  const [lang, setLang] = useState<Lang>("curl");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const form = forms[formIndex];
  const used = new Set(pathParamNames(form.path));
  const pathParams = params.filter((p) => p.in === "path" && used.has(p.name));
  const queryParams = params.filter((p) => p.in === "query");
  const relative = fillPath(form.path, values) + queryString(queryParams, values);
  const url = BASES[api] + relative;
  const code = snippets(url, isNowPath(form.path))[lang];
  const missing = pathParams.filter((p) => !values[p.name]).map((p) => p.name);

  function send() {
    setError(null);
    startTransition(async () => {
      const started = performance.now();
      try {
        const res = await fetch(`/api/nhl/${api}${relative}`);
        // The proxy always sets x-upstream-status, so a 429 without it is this site's own rate limit, not the NHL's.
        if (res.status === 429 && !res.headers.has("x-upstream-status")) {
          startTransition(() => setError("Too many requests. Wait a minute and try again."));
          return;
        }
        const body = await res.text();
        const upstream = Number(res.headers.get("x-upstream-status") ?? res.status);
        startTransition(() =>
          setResult({ status: upstream, ms: Math.round(performance.now() - started), bytes: body.length, body, url }),
        );
      } catch (e) {
        startTransition(() => setError(e instanceof Error ? e.message : String(e)));
      }
    });
  }

  const field = (p: Param) => {
    const id = `param-${p.name}`;
    const common =
      "w-full rounded-md border border-border bg-bg px-2.5 py-1.5 font-mono text-[12.5px] text-fg outline-none focus:border-accent";
    return (
      <div key={p.name} className="grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-2">
        <label htmlFor={id} className="truncate font-mono text-[12px] text-fg-muted" title={p.name}>
          {p.name}
          {p.required && <span className="text-bad">*</span>}
        </label>
        {p.enum ? (
          <select
            id={id}
            className={common}
            value={values[p.name]}
            onChange={(e) => setValues({ ...values, [p.name]: e.target.value })}
          >
            {!p.required && <option value="">(none)</option>}
            {p.enum.map((o) => (
              <option key={o.value} value={o.value}>
                {o.value} · {o.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            className={common}
            value={values[p.name]}
            placeholder={p.required ? "required" : "optional"}
            onChange={(e) => setValues({ ...values, [p.name]: e.target.value })}
          />
        )}
      </div>
    );
  };

  const ok = result && result.status >= 200 && result.status < 300;
  const shown = result ? pretty(result.body) : "";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg shadow-sm">
      {/* request snippet */}
      <div className="flex items-center justify-between border-b border-border bg-bg-subtle px-3">
        <div className="flex" role="tablist" aria-label="Request language">
          {LANGS.map((l) => (
            <button
              key={l.id}
              role="tab"
              aria-selected={lang === l.id}
              onClick={() => setLang(l.id)}
              className={`-mb-px border-b-2 px-2.5 py-2 text-xs font-medium ${
                lang === l.id ? "border-accent text-fg" : "border-transparent text-fg-subtle hover:text-fg"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <CopyButton text={code} />
      </div>
      <pre className="max-h-48 scroll-thin overflow-auto bg-bg-subtle px-4 py-3 font-mono text-[12.5px] leading-relaxed break-all whitespace-pre-wrap text-fg">
        {code}
      </pre>

      {/* try it */}
      <div className="space-y-3 border-t border-border p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Try it</h2>
          {forms.length > 1 && (
            <div className="flex rounded-md border border-border p-0.5" role="tablist" aria-label="Endpoint form">
              {forms.map((f, i) => (
                <button
                  key={f.path}
                  role="tab"
                  aria-selected={formIndex === i}
                  onClick={() => setFormIndex(i)}
                  className={`rounded-sm px-2 py-0.5 text-xs ${formIndex === i ? "bg-accent-soft font-medium text-accent" : "text-fg-muted"}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {pathParams.length + queryParams.length > 0 ? (
          <div className="space-y-2">{[...pathParams, ...queryParams].map(field)}</div>
        ) : (
          <p className="text-xs text-fg-subtle">No parameters.</p>
        )}
        <button
          type="button"
          onClick={send}
          disabled={pending || missing.length > 0}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50 dark:text-bg"
        >
          <Icon name="play" width={13} height={13} />
          {pending ? "Sending…" : missing.length ? `Fill in ${missing.join(", ")}` : "Send request"}
        </button>
        <p className="text-[11px] leading-snug text-fg-subtle">
          Sent through this site&apos;s proxy (the NHL API blocks browser requests). Responses are cached for a few minutes.
          Limited to 20 requests per minute.
        </p>
      </div>

      {/* response */}
      {(result || error) && (
        <div className="border-t border-border">
          <div className="flex items-center justify-between bg-bg-subtle px-4 py-2 text-xs">
            {error ? (
              <span className="font-medium text-bad">Request failed: {error}</span>
            ) : (
              <span className="flex items-center gap-3">
                <span className={`font-mono font-semibold ${ok ? "text-ok" : "text-bad"}`}>{result!.status}</span>
                <span className="text-fg-subtle">{result!.ms} ms</span>
                <span className="text-fg-subtle">{(result!.bytes / 1024).toFixed(1)} KB</span>
              </span>
            )}
            {result && <CopyButton text={shown} label="Copy" />}
          </div>
          {result && (
            <pre className="max-h-112 scroll-thin overflow-auto px-4 py-3 font-mono text-[12px] leading-relaxed text-fg-muted">
              {shown.length > MAX_SHOWN ? shown.slice(0, MAX_SHOWN) + "\n\n… truncated in the viewer. Copy or open the URL for the full response." : shown}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
