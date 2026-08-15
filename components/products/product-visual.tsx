import { cn } from "@/lib/utils/cn";
import type { ImageKind, Product } from "@/lib/types/product";

const KIND_SHIFT: Record<ImageKind, string> = {
  front: "scale-100",
  back: "scale-110 -translate-y-2",
  side: "translate-x-3 scale-105",
  detail: "scale-150 translate-y-8",
  fabric: "scale-[1.8] translate-y-12",
  model: "scale-100",
  color: "scale-100",
};

export function ProductVisual({
  product,
  kind = "front",
  className,
}: {
  product: Product;
  kind?: ImageKind;
  className?: string;
}) {
  const color = product.colors[0];
  const secondary = product.colors[1] ?? product.colors[0];

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{ background: color?.hex ?? "#c9b8a8" }}
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: `linear-gradient(160deg, ${secondary?.hex ?? color?.hex} 0%, transparent 55%)`,
        }}
      />
      <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay [background-image:radial-gradient(circle_at_20%_20%,white,transparent_35%),radial-gradient(circle_at_80%_80%,black,transparent_40%)]" />
      <Silhouette
        category={product.category}
        className={cn(
          "absolute inset-x-[12%] top-[8%] h-[92%] text-black/25 transition-transform duration-700",
          KIND_SHIFT[kind],
        )}
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/25 to-transparent p-4">
        <p className="font-serif text-lg text-white/90">{product.name}</p>
        <p className="text-[0.65rem] uppercase tracking-[0.22em] text-white/70">
          {color?.name}
        </p>
      </div>
    </div>
  );
}

function Silhouette({
  category,
  className,
}: {
  category: Product["category"];
  className?: string;
}) {
  if (category === "hijabs") {
    return (
      <svg viewBox="0 0 200 260" className={className} aria-hidden>
        <path
          fill="currentColor"
          d="M40 70c8-38 120-38 128 6 4 22-10 34-18 46 22 8 32 28 30 52-4 48-92 86-130 48-18-18-16-48-2-64-12-14-18-32-8-88z"
        />
      </svg>
    );
  }
  if (category === "niqab" || category === "rumali" || category === "caps" || category === "pins") {
    return (
      <svg viewBox="0 0 200 260" className={className} aria-hidden>
        <circle cx="100" cy="110" r="36" fill="currentColor" />
        <rect x="70" y="160" width="60" height="8" rx="4" fill="currentColor" />
        <rect x="82" y="180" width="36" height="6" rx="3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 280" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M100 28c18 0 28 14 30 28 14 4 22 16 20 32-18 8-22 20-22 20l18 8c20 10 32 28 34 52 4 48-8 86-18 102H38c-10-16-22-54-18-102 2-24 14-42 34-52l18-8s-4-12-22-20c-2-16 6-28 20-32 2-14 12-28 30-28z"
      />
    </svg>
  );
}
