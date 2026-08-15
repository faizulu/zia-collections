import { Container } from "@/components/ui/container";

export function PolicyPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Container className="max-w-3xl py-16">
      <p className="eyebrow">Information</p>
      <h1 className="mt-3 font-serif text-4xl">{title}</h1>
      <p className="mt-6 border border-dashed border-accent-soft bg-surface px-4 py-3 text-xs uppercase tracking-[0.14em] text-accent">
        Placeholder copy for client replacement. These are not live business policies.
      </p>
      <div className="mt-8 space-y-4 text-sm leading-7 text-muted">{children}</div>
    </Container>
  );
}
