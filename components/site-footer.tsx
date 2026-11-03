import { cacheLife } from "next/cache";
import Link from "next/link";
import site from "@/content/site.json";
import { Container } from "./container";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-xl font-semibold text-brand-strong">
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-sm text-muted">
            {site.footer.blurb}
          </p>
        </div>
        {site.footer.columns.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-semibold">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-sm text-muted hover:text-ink"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="text-sm font-semibold">Get in touch</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <a
                className="hover:text-ink"
                href={`mailto:${site.contact.email}`}
              >
                {site.contact.email}
              </a>
            </li>
            <li>{site.contact.phone}</li>
            {site.social.map((link) => (
              <li key={link.href}>
                <a className="hover:text-ink" href={link.href} rel="noopener">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-xs text-muted">
        © {year} {site.name}. {site.footer.legal}
      </Container>
    </footer>
  );
}
