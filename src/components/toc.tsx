"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import type { TocItem } from "@/lib/markdown";

/** Headings stop 96px from the top (`scroll-mt-24`); the extra room absorbs sub-pixel rounding. */
const ACTIVATION_LINE = 112;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  globalThis.addEventListener("hashchange", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
    globalThis.removeEventListener("hashchange", onChange);
  };
}

/** The section being read: the last heading that has scrolled past the activation line. */
function currentSection(items: TocItem[]): string | undefined {
  const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;

  // The last sections can be too short to ever reach the line. At the end of the page,
  // use the one the reader jumped to, or else the final section.
  const { scrollHeight, clientHeight } = document.documentElement;
  if (window.scrollY + clientHeight >= scrollHeight - 2) {
    const target = items.find((t) => `#${encodeURI(t.id)}` === location.hash);
    if (target) {
      const y = top(target.id);
      if (y > ACTIVATION_LINE && y < clientHeight) return target.id;
    }
    if (window.scrollY > 0) return items.at(-1)?.id;
  }

  return (items.findLast((t) => top(t.id) <= ACTIVATION_LINE) ?? items[0])?.id;
}

/**
 * Animates the jump to a section instead of the browser's instant anchor jump. Modified clicks
 * (new tab, new window) keep their default, and readers who ask for reduced motion get an
 * instant jump.
 */
function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const heading = document.getElementById(id);
  if (!heading) return;
  e.preventDefault();

  // Update the hash first: currentSection() reads it while the page scrolls.
  if (location.hash !== `#${encodeURI(id)}`) history.pushState(null, "", `#${id}`);

  const margin = Number.parseFloat(getComputedStyle(heading).scrollMarginTop) || 0;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: heading.getBoundingClientRect().top + window.scrollY - margin,
    behavior: reduceMotion ? "instant" : "smooth",
  });

  // Like a native anchor jump, move keyboard focus to the section without scrolling again.
  if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
}

export function Toc({ items }: { items: TocItem[] }) {
  const active = useSyncExternalStore(
    subscribe,
    () => currentSection(items),
    () => items[0]?.id,
  );
  const navRef = useRef<HTMLElement>(null);

  // Keep the highlighted link in view when the list itself is long enough to scroll.
  useEffect(() => {
    const box = navRef.current?.parentElement;
    const link = navRef.current?.querySelector('[aria-current="location"]');
    if (!box || !link) return;
    const b = box.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    if (l.top < b.top + 40) box.scrollTop += l.top - b.top - 40;
    else if (l.bottom > b.bottom - 40) box.scrollTop += l.bottom - b.bottom + 40;
  }, [active]);

  if (!items.length) return null;
  return (
    <nav ref={navRef} aria-label="On this page" className="text-[13px]">
      <p className="mb-3 flex items-center gap-2 font-semibold text-fg">On this page</p>
      <ul className="border-l border-border">
        {items.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              aria-current={t.id === active ? "location" : undefined}
              onClick={(e) => scrollToSection(e, t.id)}
              className={`-ml-px block border-l py-1 transition-colors ${t.depth === 3 ? "pl-6" : "pl-3"} ${
                t.id === active ? "border-accent font-medium text-accent" : "border-transparent text-fg-muted hover:text-fg"
              }`}
            >
              {t.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
