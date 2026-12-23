import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <p className="font-mono text-sm font-semibold text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg">This page could not be found.</h1>
      <p className="mt-3 text-fg-muted">
        It may have moved, or the address has a typo. Try search (⌘K), or start from the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium">
        <Link href="/" className="rounded-lg bg-accent px-4 py-2 text-white hover:opacity-90 dark:text-bg">
          Go to the homepage
        </Link>
        <Link href="/docs/get-started/introduction" className="rounded-lg border border-border px-4 py-2 text-fg hover:border-accent">
          Read the introduction
        </Link>
      </div>
    </div>
  );
}
