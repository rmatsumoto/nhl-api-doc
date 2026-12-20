import { getAllDocs, getDoc } from "@/lib/content";
import { docToMarkdown } from "@/lib/markdown-export";
import { siteOrigin } from "@/lib/site";

/** Serves /docs/<page>.md (rewritten here in next.config.ts) as plain Markdown. */

export function generateStaticParams() {
  return getAllDocs().map((d) => ({ slug: d.slug }));
}

export async function GET(_req: Request, ctx: RouteContext<"/md/[...slug]">) {
  const { slug } = await ctx.params;
  const doc = getDoc(slug);
  if (!doc) return new Response("Not found\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  return new Response(docToMarkdown(doc, siteOrigin()), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
