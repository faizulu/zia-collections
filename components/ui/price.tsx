import { cn } from "@/lib/utils/cn";
import { formatPrice } from "@/lib/utils/format";

export function Price({
  price,
  compareAtPrice,
  className,
}: {
  price: number;
  compareAtPrice?: number;
  className?: string;
}) {
  const onSale = compareAtPrice != null && compareAtPrice > price;
  return (
    <p className={cn("flex items-baseline gap-2 text-sm", className)}>
      <span className="font-medium tracking-wide">{formatPrice(price)}</span>
      {onSale ? (
        <span className="text-muted-soft line-through">{formatPrice(compareAtPrice)}</span>
      ) : null}
    </p>
  );
}
