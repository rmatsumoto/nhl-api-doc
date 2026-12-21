"use client";

import { useState } from "react";
import { Icon } from "./icons";
import { SidebarNav, type NavGroupData } from "./sidebar-nav";

export function MobileNav({ groups }: { groups: NavGroupData[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
        className="rounded-md p-2 text-fg-muted hover:bg-bg-muted lg:hidden"
      >
        <Icon name="menu" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[85vw] max-w-xs scroll-thin overflow-y-auto border-r border-border bg-bg p-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
              className="mb-4 rounded-md p-2 text-fg-muted hover:bg-bg-muted"
            >
              <Icon name="x" />
            </button>
            <SidebarNav groups={groups} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
