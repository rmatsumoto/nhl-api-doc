"use client";

import { useState } from "react";
import { Icon } from "./icons";

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={label ?? "Copy"}
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg px-2 py-1 text-xs text-fg-muted hover:text-fg"
    >
      <Icon name={copied ? "check" : "copy"} width={13} height={13} />
      {label && <span>{copied ? "Copied" : label}</span>}
    </button>
  );
}
