"use client";

import { useHydrated } from "@/lib/hooks/use-hydrated";
import { cn } from "@/lib/utils/cn";
import { useWishlistStore } from "@/stores/wishlist-store";
import { Heart } from "lucide-react";
import { toast } from "sonner";

export function WishlistButton({
  productId,
  productName,
  className,
}: {
  productId: string;
  productName: string;
  className?: string;
}) {
  const hydrated = useHydrated();
  const ids = useWishlistStore((state) => state.ids);
  const toggle = useWishlistStore((state) => state.toggle);
  const saved = hydrated && ids.includes(productId);

  return (
    <button
      type="button"
      aria-label={saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      aria-pressed={saved}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(productId);
        toast(saved ? "Removed from wishlist" : "Saved to wishlist");
      }}
      className={cn(
        "flex size-10 items-center justify-center bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-background",
        className,
      )}
    >
      <Heart size={16} className={saved ? "fill-rose text-rose" : ""} />
    </button>
  );
}
