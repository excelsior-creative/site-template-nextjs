import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import contact from "@/content/pages/contact.json";
import site from "@/content/site.json";

export const metadata: Metadata = {
  description: contact.seo.description,
  title: contact.seo.title,
};

export default function ContactPage() {
  const { hero, labels, emailButton, note } = contact;
  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(emailButton.subject)}`;
  const tel = `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`;
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} intro={hero.intro} title={hero.title} />
      <section className="py-section">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <ButtonLink href={mailto} label={emailButton.label} />
            <p className="mt-6 max-w-md text-muted">{note}</p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold">{labels.email}</dt>
              <dd className="mt-1 text-muted">
                <a className="hover:text-ink" href={mailto}>
                  {site.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">{labels.phone}</dt>
              <dd className="mt-1 text-muted">
                <a className="hover:text-ink" href={tel}>
                  {site.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">{labels.address}</dt>
              <dd className="mt-1 text-muted">
                {site.contact.address.map((line) => (
                  <span className="block" key={line}>
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">{labels.hours}</dt>
              <dd className="mt-1 text-muted">
                {site.contact.hours.map((line) => (
                  <span className="block" key={line}>
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Container>
      </section>
    </>
  );
}
