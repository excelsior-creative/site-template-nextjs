import Link from "next/link";
import site from "@/content/site.json";
import { ButtonLink } from "./button-link";
import { Container } from "./container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          className="font-display text-xl font-semibold text-brand-strong"
          href="/"
        >
          {site.logo.text}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <Link
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink href={site.headerCta.href} label={site.headerCta.label} />
        </nav>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-button border border-line px-4 py-2 text-sm font-medium">
            Menu
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 flex w-56 flex-col gap-1 rounded-card border border-line bg-background p-3 shadow-lg"
          >
            {[...site.nav, site.headerCta].map((item) => (
              <Link
                className="rounded-md px-3 py-2 text-sm hover:bg-surface"
                href={item.href}
                key={`${item.label}-${item.href}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </Container>
    </header>
  );
}
