import type { Metadata } from "next";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import services from "@/content/pages/services.json";

export const metadata: Metadata = {
  description: services.seo.description,
  title: services.seo.title,
};

export default function ServicesPage() {
  const { hero, process, cta } = services;
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} intro={hero.intro} title={hero.title} />
      <section className="py-section">
        <Container className="grid gap-6 md:grid-cols-3">
          {services.services.map((service) => (
            <article
              className="flex flex-col rounded-card border border-line p-8"
              key={service.title}
            >
              <h2 className="text-2xl font-semibold">{service.title}</h2>
              <p className="mt-3 text-muted">{service.summary}</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-6 text-sm">
                {service.points.map((point) => (
                  <li className="flex gap-2" key={point}>
                    <span aria-hidden className="text-accent">
                      ●
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Container>
      </section>
      <section className="border-y border-line bg-surface py-section">
        <Container>
          <SectionHeading title={process.title} />
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {process.steps.map((step, index) => (
              <li key={step.title}>
                <span className="font-display text-4xl text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-1 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <CtaBand {...cta} />
    </>
  );
}
