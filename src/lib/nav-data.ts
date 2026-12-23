import "server-only";
import { getNavigation } from "./content";
import type { NavGroupData } from "@/components/sidebar-nav";

/** The navigation tree, trimmed to what the client-side sidebar and mobile menu need. */
export function navData(): NavGroupData[] {
  return getNavigation().map((g) => {
    const page = (d: (typeof g.pages)[number]) => ({
      title: d.title,
      url: d.url,
      method: d.endpoint?.method,
      status: d.endpoint?.status,
    });
    return {
      slug: g.slug,
      title: g.title,
      icon: g.icon,
      standalone: g.standalone,
      pages: g.pages.map(page),
      subgroups: g.subgroups.map((s) => ({ slug: s.slug, title: s.title, pages: s.pages.map(page) })),
    };
  });
}
