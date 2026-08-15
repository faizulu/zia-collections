import { cn } from "@/lib/utils/cn";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center bg-foreground/80 px-2 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-background",
        className,
      )}
    >
      {children}
    </span>
  );
}
