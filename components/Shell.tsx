import type { ReactNode } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

type ShellProps = {
  summary?: string;
  title?: string;
  home?: boolean;
  children: ReactNode;
};

export function Shell({ summary, title, home = false, children }: ShellProps) {
  return (
    <div className="min-h-dvh bg-bg text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-surface focus:px-4 focus:py-2 focus:font-ui focus:text-label focus:text-ink"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 bg-glass backdrop-blur-[var(--blur-bokeh)]">
        <div className="mx-auto flex w-full max-w-[var(--grid-max)] items-center justify-between gap-4 px-5 py-4">
          {home ? (
            <h1 className="font-display text-h1 font-extrabold">Prototypes</h1>
          ) : (
            <Link
              href="/"
              className="squircle rounded-chip font-display text-h3 font-bold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-chili"
            >
              Prototypes
            </Link>
          )}
          <ThemeToggle />
        </div>
      </header>
      <main id="content" className="mx-auto w-full max-w-[var(--grid-max)] px-5 py-8">
        {home ? (
          summary ? (
            <p className="mb-8 max-w-2xl font-ui text-lead text-ink-2">{summary}</p>
          ) : null
        ) : (
          <div className="mb-8">
            <h1 className="font-display text-h1 font-extrabold">{title}</h1>
            {summary ? (
              <p className="mt-4 max-w-2xl font-ui text-lead text-ink-2">{summary}</p>
            ) : null}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
