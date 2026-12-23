import type { Metadata } from "next";
import Link from "next/link";
import { getHome, getNavigation, SITE, type NavGroup } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { Icon } from "@/components/icons";

export function generateMetadata(): Metadata {
  return { title: { absolute: SITE.name }, description: getHome().description };
}

/** "12 endpoints", or "5 guides" for a section without endpoints. */
function countLabel(group: NavGroup): string {
  const pages = [...group.pages, ...group.subgroups.flatMap((s) => s.pages)];
  const endpoints = pages.filter((p) => p.endpoint).length;
  const [n, noun] = endpoints > 0 ? [endpoints, "endpoint"] : [pages.length, "guide"];
  return `${n} ${noun}${n === 1 ? "" : "s"}`;
}

function CategoryCard({ group }: { group: NavGroup }) {
  const href = group.pages[0]?.url ?? group.subgroups[0]?.pages[0]?.url ?? "/docs";
  return (
    <Link
      href={href}
      className={`group relative flex flex-col rounded-2xl border bg-bg p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        group.featured ? "border-accent/50" : "border-border"
      }`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
          <Icon name={group.icon ?? "file"} width={22} height={22} />
        </span>
        {group.featured && (
          <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-white dark:text-bg">Featured</span>
        )}
      </span>
      <span className="mt-4 flex items-center gap-1 text-[17px] font-semibold text-fg">
        {group.title}
        <Icon
          name="chevronRight"
          width={16}
          height={16}
          className="text-fg-subtle transition group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none"
        />
      </span>
      {group.description && <span className="mt-1.5 text-sm/relaxed text-fg-muted">{group.description}</span>}
      <span className="mt-auto pt-4 text-xs font-medium text-fg-subtle">{countLabel(group)}</span>
    </Link>
  );
}

export default async function HomePage() {
  const home = getHome();
  const { content } = await renderMarkdown(home.body);
  const groups = getNavigation().filter((g) => !g.standalone);

  return (
    <div className="relative isolate overflow-hidden">
      {/* Soft wash behind the hero */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-112 bg-linear-to-b from-accent-soft to-transparent" />

      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-16 pb-20 text-center sm:px-8 sm:pt-24">
        {home.eyebrow && (
          <p className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-fg-muted">{home.eyebrow}</p>
        )}
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-fg sm:text-5xl">{home.title}</h1>
        <p className="mt-5 max-w-2xl text-lg/relaxed text-pretty text-fg-muted">{home.description}</p>
        <div className="prose mt-4 max-w-2xl text-pretty">{content}</div>

        <nav aria-label="Sections" className="mt-12 w-full">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <li key={g.slug} className="flex">
                <CategoryCard group={g} />
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-fg-muted">
          <Link href="/docs/get-started/quickstart" className="font-medium text-accent hover:underline">
            Quickstart
          </Link>
          <a href="/llms.txt" className="hover:text-fg">
            llms.txt for AI tools
          </a>
          <a href={SITE.repo} target="_blank" rel="noreferrer" className="hover:text-fg">
            GitHub
          </a>
        </p>
      </section>
    </div>
  );
}
