import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 text-muted">That page doesn't exist or has moved.</p>
      <div className="mt-8">
        <ButtonLink href="/" label="Back to home" />
      </div>
    </Container>
  );
}
