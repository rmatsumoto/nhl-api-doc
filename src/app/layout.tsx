import type { Metadata } from "next";
import Link from "next/link";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getAllDocs, getNavigation, SITE } from "@/lib/content";
import { siteOrigin } from "@/lib/site";
import { SidebarNav, type NavGroupData } from "@/components/sidebar-nav";
import { MobileNav } from "@/components/mobile-nav";
import { Search, type SearchItem } from "@/components/search";
import { ThemeToggle, themeScript } from "@/components/theme-toggle";
import { Icon } from "@/components/icons";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-face", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: "Unofficial, verified reference for the public NHL Web and Stats APIs, with NHL Edge tracking data. Built for people and AI tools.",
  alternates: { types: { "text/plain": "/llms.txt" } },
};

function navData(): NavGroupData[] {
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
      pages: g.pages.map(page),
      subgroups: g.subgroups.map((s) => ({ slug: s.slug, title: s.title, pages: s.pages.map(page) })),
    };
  });
}

function searchIndex(): SearchItem[] {
  return getAllDocs().map((d) => ({
    title: d.title,
    url: d.url,
    section: [d.group.title, d.subgroup?.title].filter(Boolean).join(" › "),
    description: d.description,
    path: d.endpoint?.endpoints[0].path,
  }));
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  const groups = navData();
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-bg focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-sm">
          <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-3 px-4 lg:px-6">
            <MobileNav groups={groups} />
            <Link href="/docs/get-started/introduction" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
              <span className="grid size-7 place-items-center rounded-lg bg-accent text-[10px] font-bold text-white dark:text-bg">NHL</span>
              <span className="hidden sm:inline">API Reference</span>
            </Link>
            <div className="flex flex-1 justify-center px-2">
              <Search items={searchIndex()} />
            </div>
            <nav className="flex items-center gap-1 text-sm">
              <a href="/llms.txt" className="hidden rounded-md px-2.5 py-1.5 text-fg-muted hover:bg-bg-muted hover:text-fg md:block">
                llms.txt
              </a>
              <a
                href={SITE.repo}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repository"
                className="rounded-md p-2 text-fg-muted hover:bg-bg-muted hover:text-fg"
              >
                <Icon name="github" />
              </a>
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <div className="mx-auto flex max-w-[1600px]">
          <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-72 shrink-0 scroll-thin overflow-y-auto border-r border-border px-4 pt-6 lg:block">
            <SidebarNav groups={groups} />
          </aside>
          <main id="content" className="min-w-0 flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
