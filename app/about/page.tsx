import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import about from "@/content/pages/about.json";

export const metadata: Metadata = {
  description: about.seo.description,
  title: about.seo.title,
};

export default function AboutPage() {
  const { hero, story, values, team } = about;
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} intro={hero.intro} title={hero.title} />
      <section className="py-section">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <Image
            alt={story.image.alt}
            className="aspect-[4/3] w-full rounded-card object-cover"
            height={story.image.height}
            src={story.image.src}
            width={story.image.width}
          />
          <div>
            <SectionHeading title={story.title} />
            {story.paragraphs.map((paragraph) => (
              <p className="mt-4 text-lg text-muted" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-line bg-surface py-section">
        <Container>
          <SectionHeading title={values.title} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.items.map((item) => (
              <div
                className="rounded-card border border-line bg-background p-6"
                key={item.title}
              >
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-section">
        <Container>
          <SectionHeading title={team.title} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {team.members.map((member) => (
              <li
                className="rounded-card border border-line p-6"
                key={member.name}
              >
                <p className="font-display text-xl font-semibold">
                  {member.name}
                </p>
                <p className="mt-1 text-sm text-muted">{member.role}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
