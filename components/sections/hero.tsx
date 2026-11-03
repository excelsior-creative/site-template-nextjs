import Image from "next/image";
import type home from "@/content/pages/home.json";
import { ButtonLink } from "../button-link";
import { Container } from "../container";

export function Hero({ content }: { content: (typeof home)["hero"] }) {
  return (
    <section className="overflow-hidden">
      <Container className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            {content.eyebrow}
          </p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{content.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink
              href={content.primaryCta.href}
              label={content.primaryCta.label}
            />
            <ButtonLink
              href={content.secondaryCta.href}
              label={content.secondaryCta.label}
              variant="secondary"
            />
          </div>
        </div>
        <Image
          alt={content.image.alt}
          className="aspect-[4/3] w-full rounded-card object-cover"
          height={content.image.height}
          priority
          src={content.image.src}
          width={content.image.width}
        />
      </Container>
    </section>
  );
}
