import "server-only";
import { Fragment } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import Link from "next/link";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { visit } from "unist-util-visit";
import { cacheLife } from "next/cache";
import type { Root as MdRoot, Blockquote, Paragraph, Text } from "mdast";
import type { Root as HastRoot, Element } from "hast";
import type { ComponentProps, ReactElement } from "react";
import { CopyButton } from "@/components/copy-button";

export interface TocItem {
  id: string;
  text: string;
  depth: 2 | 3;
}

const CALLOUT = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/;

/** GitHub-style alerts: `> [!NOTE]` becomes <div class="callout callout-note">. */
function remarkCallouts() {
  return (tree: MdRoot) => {
    visit(tree, "blockquote", (node: Blockquote) => {
      const first = node.children[0] as Paragraph | undefined;
      const text = first?.type === "paragraph" ? (first.children[0] as Text | undefined) : undefined;
      if (text?.type !== "text") return;
      const m = text.value.match(CALLOUT);
      if (!m) return;
      const kind = m[1].toLowerCase();
      text.value = text.value.replace(CALLOUT, "");
      if (!text.value.trim()) {
        first!.children.shift();
        // drop the line break that follows the marker
        if (first!.children[0]?.type === "break") first!.children.shift();
        if (!first!.children.length) node.children.shift();
      }
      node.data = { hName: "div", hProperties: { className: ["callout", `callout-${kind}`], "data-kind": kind } };
    });
  };
}

function textOf(node: Element): string {
  let s = "";
  visit(node, "text", (t: { value: string }) => {
    s += t.value;
  });
  return s;
}

function collectToc(toc: TocItem[]) {
  return () => (tree: HastRoot) => {
    visit(tree, "element", (el: Element) => {
      if ((el.tagName === "h2" || el.tagName === "h3") && el.properties?.id) {
        toc.push({ id: el.properties.id, text: textOf(el), depth: el.tagName === "h2" ? 2 : 3 });
      }
    });
  };
}

function Anchor({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/") && !href.endsWith(".txt") && !href.endsWith(".md")) {
    return <Link href={href} {...props} />;
  }
  const external = /^https?:/.test(href);
  return <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...props} />;
}

function Heading(Tag: "h2" | "h3") {
  return function H({ id, children, ...props }: ComponentProps<"h2">) {
    return (
      <Tag id={id} {...props} className="group scroll-mt-24">
        {children}
        {id && (
          <a href={`#${id}`} aria-label="Link to this section" className="ml-2 text-fg-subtle opacity-0 group-hover:opacity-100">
            #
          </a>
        )}
      </Tag>
    );
  };
}

/** Code blocks from rehype-pretty-code arrive as <figure data-rehype-pretty-code-figure><pre>…</pre></figure>. */
function Figure({ children, ...props }: ComponentProps<"figure">) {
  const raw = (props as { "data-raw"?: string })["data-raw"];
  return (
    <figure {...props} className="code-figure group relative">
      {raw && (
        <div className="absolute top-2 right-2 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
          <CopyButton text={raw} />
        </div>
      )}
      {children}
    </figure>
  );
}

/** Store each code block's plain text on its <figure> so the copy button can use it. */
function rehypeCodeRaw() {
  return (tree: HastRoot) => {
    visit(tree, "element", (el: Element) => {
      const props = el.properties ?? {};
      const isCodeFigure =
        el.tagName === "figure" && ("dataRehypePrettyCodeFigure" in props || "data-rehype-pretty-code-figure" in props);
      if (!isCodeFigure) return;
      const pre = el.children.find((c): c is Element => c.type === "element" && c.tagName === "pre");
      if (pre) el.properties = { ...el.properties, "data-raw": textOf(pre) };
    });
  };
}

/**
 * Markdown → React elements. If rendering fails, the page still builds: it shows a warning and
 * the raw Markdown instead of an empty article, and the error is logged.
 */
export async function renderMarkdown(source: string): Promise<{ content: ReactElement; toc: TocItem[] }> {
  try {
    return await renderMarkdownCached(source);
  } catch (error) {
    console.error("renderMarkdown failed; showing the raw Markdown instead", error);
    const content = (
      <>
        <div className="callout callout-caution" data-kind="caution">
          <p>This page could not be rendered. The raw Markdown is shown below.</p>
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap">{source}</pre>
      </>
    );
    return { content, toc: [] };
  }
}

/**
 * Cached because Shiki loads grammars asynchronously, which would otherwise count as uncached work
 * during prerender. Output depends only on `source`. Errors are caught by the caller, outside the
 * cache, so a failure is retried instead of being cached.
 */
async function renderMarkdownCached(source: string) {
  "use cache";
  cacheLife("max");
  const toc: TocItem[] = [];
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkCallouts)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypePrettyCode, {
      theme: { light: "github-light", dark: "github-dark-dimmed" },
      keepBackground: false,
      defaultLang: { block: "text" },
    })
    .use(rehypeCodeRaw)
    .use(collectToc(toc));
  const hast = await processor.run(processor.parse(source));
  // The library types its result as the global JSX.Element, which React 19's types no longer declare.
  const content = toJsxRuntime(hast, {
    Fragment,
    jsx,
    jsxs,
    components: { a: Anchor, h2: Heading("h2"), h3: Heading("h3"), figure: Figure },
  }) as ReactElement;
  return { content, toc };
}
