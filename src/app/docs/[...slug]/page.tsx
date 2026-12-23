import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllDocs, getDoc, getNeighbors, SITE } from "@/lib/content";
import { renderMarkdown, type TocItem } from "@/lib/markdown";
import { changesMarkdown, docToMarkdown } from "@/lib/markdown-export";
import { siteOrigin } from "@/lib/site";
import { CopyPage } from "@/components/copy-page";
import { EndpointHeader, ParamsTable, UpstreamChanges } from "@/components/endpoint-reference";
import { IdLookup } from "@/components/id-lookup";
import { Playground } from "@/components/playground";
import { Toc } from "@/components/toc";
import { Icon } from "@/components/icons";

// No shared loading shell: a <Suspense> fallback would replace the article in the prerendered HTML,
// hiding it from readers without JavaScript (AI crawlers included). Pages are static, so links
// use prefetch={true} to load the whole page before the click instead.
export const instant = false;

export function generateStaticParams() {
  return getAllDocs().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props: PageProps<"/docs/[...slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const doc = getDoc(slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: doc.url, types: { "text/markdown": `${doc.url}.md` } },
  };
}

export default async function DocPage(props: PageProps<"/docs/[...slug]">) {
  const { slug } = await props.params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  const source = doc.generated === "changes" ? `${doc.body}\n\n${changesMarkdown()}` : doc.body;
  const { content, toc } = await renderMarkdown(source);
  const { prev, next } = getNeighbors(doc);
  const ep = doc.endpoint;
  const fullToc: TocItem[] = ep
    ? [
        ...(ep.params.some((p) => p.in === "path") ? [{ id: "path-parameters", text: "Path parameters", depth: 2 as const }] : []),
        ...(ep.params.some((p) => p.in === "query") ? [{ id: "query-parameters", text: "Query parameters", depth: 2 as const }] : []),
        ...toc,
      ]
    : toc;

  let width = ep ? "max-w-3xl" : "max-w-184";
  if (doc.teams) width = "mx-auto max-w-5xl";

  return (
    <div className="flex gap-10 px-4 py-8 sm:px-8 lg:px-12">
      <article className={`min-w-0 flex-1 ${width}`}>
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-[13px] text-fg-subtle">
          <span className="font-medium text-accent">{doc.teams ? "Tools" : doc.group.title}</span>
          {doc.subgroup && (
            <>
              <Icon name="chevronRight" width={12} height={12} />
              <span>{doc.subgroup.title}</span>
            </>
          )}
        </nav>
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[1.9rem] leading-tight font-semibold tracking-tight text-fg">{doc.title}</h1>
          <div className="pt-1.5">
            <CopyPage markdown={docToMarkdown(doc, siteOrigin())} mdUrl={`${doc.url}.md`} />
          </div>
        </div>
        {doc.description && <p className="mt-3 text-[16.5px] leading-relaxed text-fg-muted">{doc.description}</p>}

        {ep && (
          <div className="mt-6 space-y-8">
            <EndpointHeader endpoint={ep} />
            {/* On narrow screens the playground sits inline; on wide screens it moves to the right column. */}
            <div className="xl:hidden">
              <Playground api={ep.api} forms={ep.endpoints} params={ep.params} />
            </div>
            <UpstreamChanges changes={ep.upstreamChanges} />
            <ParamsTable endpoint={ep} />
          </div>
        )}

        {doc.teams && <IdLookup teams={doc.teams} />}

        <div className="prose mt-8">{content}</div>

        <footer className="mt-14 border-t border-border pt-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link href={prev.url} prefetch={true} className="group rounded-xl border border-border p-4 hover:border-accent">
                <span className="text-xs text-fg-subtle">Previous</span>
                <span className="mt-1 flex items-center gap-1 font-medium text-fg">
                  <Icon name="chevronLeft" width={14} height={14} />
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={next.url} prefetch={true} className="group rounded-xl border border-border p-4 text-right hover:border-accent">
                <span className="text-xs text-fg-subtle">Next</span>
                <span className="mt-1 flex items-center justify-end gap-1 font-medium text-fg">
                  {next.title}
                  <Icon name="chevronRight" width={14} height={14} />
                </span>
              </Link>
            )}
          </div>
          <p className="mt-8 flex flex-wrap gap-x-4 gap-y-1 text-xs text-fg-subtle">
            <a href={`${SITE.repo}/blob/main/${doc.file}`} target="_blank" rel="noreferrer" className="hover:text-fg">
              Edit this page on GitHub
            </a>
            <a href={`${doc.url}.md`} className="hover:text-fg">
              View as Markdown
            </a>
            <span>
              Based on{" "}
              <a href={SITE.upstream} target="_blank" rel="noreferrer" className="underline hover:text-fg">
                Zmalski/NHL-API-Reference
              </a>{" "}
              (MIT)
            </span>
          </p>
        </footer>
      </article>

      {!doc.teams && (
        <aside className={`hidden shrink-0 xl:block ${ep ? "w-[440px]" : "w-56"}`}>
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] scroll-thin overflow-y-auto pb-6">
            {ep ? <Playground api={ep.api} forms={ep.endpoints} params={ep.params} /> : <Toc items={fullToc} />}
          </div>
        </aside>
      )}
    </div>
  );
}
