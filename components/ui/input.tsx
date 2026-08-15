import { cn } from "@/lib/utils/cn";
import { InputHTMLAttributes, forwardRef } from "react";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "h-12 w-full border border-border bg-surface-elevated px-4 text-sm text-foreground placeholder:text-muted-soft transition-colors focus:border-accent",
          className,
        )}
        {...props}
      />
    );
  },
);
