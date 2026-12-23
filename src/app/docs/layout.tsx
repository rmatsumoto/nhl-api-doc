import { navData } from "@/lib/nav-data";
import { SidebarNav } from "@/components/sidebar-nav";

/** Docs pages get the sidebar; the homepage doesn't. */
export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="mx-auto flex max-w-[1600px]">
      <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-72 shrink-0 scroll-thin overflow-y-auto border-r border-border px-4 pt-6 lg:block">
        <SidebarNav groups={navData()} />
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
