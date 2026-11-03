import { Container } from "./container";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="py-20 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
      </Container>
    </section>
  );
}
