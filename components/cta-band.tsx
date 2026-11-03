import { ButtonLink } from "./button-link";
import { Container } from "./container";

export function CtaBand({
  title,
  body,
  button,
}: {
  title: string;
  body: string;
  button: { label: string; href: string };
}) {
  return (
    <section className="py-section">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 rounded-card bg-brand px-8 py-12 text-brand-contrast md:flex-row md:items-center md:px-12">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold">{title}</h2>
            <p className="mt-3 opacity-90">{body}</p>
          </div>
          <ButtonLink
            href={button.href}
            label={button.label}
            variant="inverse"
          />
        </div>
      </Container>
    </section>
  );
}
