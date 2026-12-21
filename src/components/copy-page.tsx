"use client";

import { useState } from "react";
import { Icon } from "./icons";

/** "Copy page" split button with Markdown and AI options, as on jamdesk-style docs. */
export function CopyPage({ markdown, mdUrl }: { markdown: string; mdUrl: string }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function claudeUrl() {
    const abs = new URL(mdUrl, location.origin).href;
    const q = `Read ${abs} so I can ask questions about this NHL API endpoint.`;
    return `https://claude.ai/new?q=${encodeURIComponent(q)}`;
  }

  return (
    <div className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={() => void copy()}
        className="inline-flex items-center gap-1.5 rounded-l-lg border border-border px-2.5 py-1 text-xs font-medium text-fg-muted hover:bg-bg-muted hover:text-fg"
      >
        <Icon name={copied ? "check" : "copy"} width={13} height={13} />
        {copied ? "Copied" : "Copy page"}
      </button>
      <button
        type="button"
        aria-label="More page options"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="rounded-r-lg border border-l-0 border-border px-1.5 text-fg-muted hover:bg-bg-muted hover:text-fg"
      >
        <Icon name="chevronDown" width={13} height={13} />
      </button>
      {open && (
        <div
          className="absolute top-full right-0 z-30 mt-1 w-64 rounded-lg border border-border bg-bg p-1 text-sm shadow-lg"
          onMouseLeave={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => {
              void copy();
              setOpen(false);
            }}
            className="flex w-full items-start gap-2.5 rounded-md px-2.5 py-2 text-left hover:bg-bg-muted"
          >
            <Icon name="copy" className="mt-0.5" />
            <span>
              <span className="block font-medium">Copy page</span>
              <span className="text-xs text-fg-subtle">Copy as Markdown for LLMs</span>
            </span>
          </button>
          <a href={mdUrl} target="_blank" rel="noreferrer" className="flex items-start gap-2.5 rounded-md px-2.5 py-2 hover:bg-bg-muted">
            <Icon name="file" className="mt-0.5" />
            <span>
              <span className="block font-medium">View as Markdown</span>
              <span className="text-xs text-fg-subtle">Open this page as plain text</span>
            </span>
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.open(claudeUrl(), "_blank", "noreferrer");
            }}
            className="flex items-start gap-2.5 rounded-md px-2.5 py-2 hover:bg-bg-muted"
          >
            <Icon name="sparkle" className="mt-0.5" />
            <span>
              <span className="block font-medium">Open in Claude</span>
              <span className="text-xs text-fg-subtle">Ask questions about this page</span>
            </span>
          </a>
        </div>
      )}
    </div>
  );
}
