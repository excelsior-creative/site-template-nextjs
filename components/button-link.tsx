import Link from "next/link";

type Variant = "primary" | "secondary" | "inverse";

const styles: Record<Variant, string> = {
  inverse:
    "bg-brand-contrast text-brand-strong hover:bg-surface border border-transparent",
  primary:
    "bg-brand text-brand-contrast hover:bg-brand-strong border border-transparent",
  secondary: "border border-line text-ink hover:border-brand hover:text-brand",
};

export function ButtonLink({
  href,
  label,
  variant = "primary",
}: {
  href: string;
  label: string;
  variant?: Variant;
}) {
  const className = `inline-flex items-center justify-center rounded-button px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]}`;
  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external) {
    return (
      <a className={className} href={href}>
        {label}
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      {label}
    </Link>
  );
}
