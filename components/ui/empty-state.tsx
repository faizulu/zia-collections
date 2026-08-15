import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import { buttonVariants } from "./button";

export function EmptyState({
  title,
  body,
  href,
  cta,
}: {
  title: string;
  body: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <h1 className="font-serif text-3xl font-medium">{title}</h1>
      <p className="mt-3 text-sm leading-7 text-muted">{body}</p>
      {href && cta ? (
        <Link href={href} className={cn(buttonVariants(), "mt-8 inline-flex")}>
          {cta}
        </Link>
      ) : null}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse bg-accent-soft/40", className)} />;
}
