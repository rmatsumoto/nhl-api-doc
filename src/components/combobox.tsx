"use client";

import { useId, useRef, useState } from "react";
import { Icon } from "./icons";

export interface ComboOption {
  key: string;
  label: string;
  detail?: string;
}

/** A text input with a filtered list under it. The parent owns the text and decides which options match. */
export function Combobox({
  label,
  placeholder,
  text,
  options,
  empty,
  onText,
  onPick,
  onOpen,
  onClose,
  onClear,
}: {
  label: string;
  placeholder: string;
  text: string;
  options: ComboOption[];
  /** Shown in the list when there are no options. */
  empty: string;
  onText: (text: string) => void;
  onPick: (key: string) => void;
  onOpen?: () => void;
  onClose?: () => void;
  /** Shows a clear button. */
  onClear?: () => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);

  function show() {
    if (open) return;
    setActive(0);
    setOpen(true);
    onOpen?.();
  }
  function close() {
    setOpen(false);
    onClose?.();
  }
  function pick(option: ComboOption | undefined) {
    if (!option) return;
    onPick(option.key);
    setOpen(false);
  }
  function move(to: number) {
    const next = Math.max(0, Math.min(to, options.length - 1));
    setActive(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (open) move(active + (e.key === "ArrowDown" ? 1 : -1));
      else show();
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      pick(options[active]);
    } else if (e.key === "Escape" && open) {
      close();
    }
  }

  return (
    <div className="relative">
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-fg">
        {label}
      </label>
      <div className="relative">
        <input
          ref={input}
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && options.length > 0 ? `${id}-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={text}
          onChange={(e) => {
            show();
            setActive(0);
            onText(e.target.value);
          }}
          onFocus={(e) => {
            e.target.select();
            show();
          }}
          onClick={show}
          onBlur={close}
          onKeyDown={onKeyDown}
          className="w-full rounded-lg border border-border bg-bg py-2 pr-9 pl-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus:border-accent"
        />
        {onClear ? (
          <button
            type="button"
            aria-label={`Clear ${label.toLowerCase()}`}
            onClick={() => {
              onClear();
              input.current?.focus();
            }}
            className="absolute inset-y-0 right-0 px-3 text-fg-subtle hover:text-fg"
          >
            <Icon name="x" width={14} height={14} />
          </button>
        ) : (
          <Icon
            name="chevronDown"
            width={14}
            height={14}
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-fg-subtle"
          />
        )}
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-20 mt-1 rounded-lg border border-border bg-bg shadow-lg">
          <ul ref={list} id={`${id}-list`} role="listbox" aria-label={label} className="max-h-72 scroll-thin overflow-y-auto p-1">
            {options.map((o, i) => (
              <li
                key={o.key}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === active}
                // Keep focus in the input, so its blur doesn't close the list before the click lands.
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(o)}
                className={`flex cursor-pointer items-baseline justify-between gap-3 rounded-md px-2.5 py-1.5 text-sm ${
                  i === active ? "bg-accent-soft text-accent" : "text-fg"
                }`}
              >
                <span className="truncate">{o.label}</span>
                {o.detail && <span className="shrink-0 text-xs text-fg-subtle">{o.detail}</span>}
              </li>
            ))}
          </ul>
          {options.length === 0 && <p className="px-3 pb-3 text-sm text-fg-subtle">{empty}</p>}
        </div>
      )}
    </div>
  );
}
