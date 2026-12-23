"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icons";

export interface NavPage {
  title: string;
  url: string;
  method?: string;
  status?: "working" | "partial" | "unavailable";
}
export interface NavGroupData {
  slug: string;
  title: string;
  icon?: string;
  pages: NavPage[];
  subgroups: { slug: string; title: string; pages: NavPage[] }[];
}

function PageLink({ page, active, onNavigate }: { page: NavPage; active: boolean; onNavigate?: () => void }) {
  return (
    <Link
      href={page.url}
      prefetch={true}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13.5px] leading-snug transition-colors ${
        active ? "bg-accent-soft font-medium text-accent" : "text-fg-muted hover:bg-bg-muted hover:text-fg"
      }`}
    >
      {page.method && (
        <span
          className={`w-8 shrink-0 font-mono text-[10px] font-semibold ${
            page.status === "unavailable" ? "text-fg-subtle line-through" : "text-ok"
          }`}
        >
          {page.method}
        </span>
      )}
      <span className="truncate">{page.title}</span>
    </Link>
  );
}

export function SidebarNav({ groups, onNavigate }: { groups: NavGroupData[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation" className="space-y-7 pb-10 text-sm">
      {groups.map((g) => (
        <div key={g.slug}>
          <div className="mb-2 flex items-center gap-2 px-2.5 text-[13px] font-semibold text-fg">
            {g.icon && <Icon name={g.icon} className="text-accent" />}
            {g.title}
          </div>
          <ul className="space-y-0.5">
            {g.pages.map((p) => (
              <li key={p.url}>
                <PageLink page={p} active={pathname === p.url} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
          {g.subgroups.map((s) => {
            const open = s.pages.some((p) => p.url === pathname);
            return (
              <details key={s.slug} open={open || undefined} className="group/sub mt-1">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-2.5 py-1.5 text-[13.5px] text-fg-muted hover:bg-bg-muted hover:text-fg [&::-webkit-details-marker]:hidden">
                  {s.title}
                  <Icon name="chevronRight" width={14} height={14} className="transition-transform group-open/sub:rotate-90" />
                </summary>
                <ul className="mt-0.5 ml-2.5 space-y-0.5 border-l border-border pl-2">
                  {s.pages.map((p) => (
                    <li key={p.url}>
                      <PageLink page={p} active={pathname === p.url} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
