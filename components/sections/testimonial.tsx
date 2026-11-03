import Image from "next/image";
import type home from "@/content/pages/home.json";
import { Container } from "../container";

export function Testimonial({
  content,
}: {
  content: (typeof home)["testimonial"];
}) {
  return (
    <section className="py-section">
      <Container>
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="font-display text-2xl leading-snug md:text-3xl">
            “{content.quote}”
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-center gap-4">
            <Image
              alt={content.image.alt}
              className="size-12 rounded-full object-cover"
              height={96}
              src={content.image.src}
              width={96}
            />
            <span className="text-left">
              <span className="block font-semibold">{content.name}</span>
              <span className="block text-sm text-muted">{content.role}</span>
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
