"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "./icons";

export interface SearchItem {
  title: string;
  url: string;
  section: string;
  description: string;
  path?: string;
}

function score(item: SearchItem, terms: string[]): number {
  const title = item.title.toLowerCase();
  const hay = `${title} ${item.section} ${item.path ?? ""} ${item.description}`.toLowerCase();
  let s = 0;
  for (const t of terms) {
    if (!hay.includes(t)) return 0;
    s += title.includes(t) ? 3 : item.path?.toLowerCase().includes(t) ? 2 : 1;
  }
  return s;
}

export function Search({ items }: { items: SearchItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length
    ? items
        .map((i) => ({ i, s: score(i, terms) }))
        .filter((r) => r.s > 0)
        .toSorted((a, b) => b.s - a.s)
        .slice(0, 12)
        .map((r) => r.i)
    : items.slice(0, 8);

  function show() {
    setQuery("");
    setActive(0);
    setOpen(true);
    dialog.current?.showModal();
  }
  function hide() {
    setOpen(false);
    dialog.current?.close();
  }
  function go(url: string) {
    hide();
    router.push(url);
  }

  // Global shortcut: ⌘K / Ctrl+K and "/" open search.
  const onShortcut = useEffectEvent((e: KeyboardEvent) => {
    const typing = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    const shortcut = (e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing);
    if (!shortcut) return;
    e.preventDefault();
    if (dialog.current?.open) hide();
    else show();
  });
  useEffect(() => {
    const handler = (e: KeyboardEvent) => onShortcut(e);
    globalThis.addEventListener("keydown", handler);
    return () => globalThis.removeEventListener("keydown", handler);
  }, []);

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      go(results[active].url);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        className="flex w-full max-w-sm items-center gap-2 rounded-lg border border-border bg-bg-subtle px-3 py-1.5 text-sm text-fg-subtle hover:border-fg-subtle"
      >
        <Icon name="search" />
        <span className="flex-1 truncate text-left">Search endpoints…</span>
        <kbd className="hidden rounded-sm border border-border px-1.5 font-mono text-[11px] sm:inline">⌘K</kbd>
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && hide()}
        className="mx-auto mt-[12vh] w-[min(640px,92vw)] rounded-xl border border-border bg-bg p-0 text-fg shadow-2xl backdrop:bg-black/40"
      >
        {open && (
          <div>
            <div className="flex items-center gap-2 border-b border-border px-4">
              <Icon name="search" className="text-fg-subtle" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Search by name, path or topic (e.g. shot speed, standings)"
                aria-label="Search documentation"
                className="h-12 flex-1 bg-transparent text-[15px] outline-none placeholder:text-fg-subtle"
              />
              <kbd className="rounded-sm border border-border px-1.5 font-mono text-[11px] text-fg-subtle">esc</kbd>
            </div>
            <ul className="max-h-[60vh] scroll-thin overflow-y-auto p-2" role="listbox">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-fg-subtle">No results</li>}
              {results.map((r, i) => (
                <li key={r.url} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r.url)}
                    className={`w-full rounded-lg px-3 py-2 text-left ${i === active ? "bg-accent-soft" : ""}`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium">{r.title}</span>
                      <span className="shrink-0 text-xs text-fg-subtle">{r.section}</span>
                    </div>
                    {r.path && <div className="truncate font-mono text-xs text-fg-subtle">{r.path}</div>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </>
  );
}
