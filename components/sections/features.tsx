import type home from "@/content/pages/home.json";
import { Container } from "../container";
import { SectionHeading } from "../section-heading";

export function Features({ content }: { content: (typeof home)["features"] }) {
  return (
    <section className="border-y border-line bg-surface py-section">
      <Container>
        <SectionHeading
          eyebrow={content.eyebrow}
          intro={content.intro}
          title={content.title}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {content.items.map((item, index) => (
            <div
              className="rounded-card border border-line bg-background p-6"
              key={item.title}
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-contrast">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
