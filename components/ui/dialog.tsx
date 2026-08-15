"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({
  children,
  className,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title: string;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-[2px]" />
      <DialogPrimitive.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-[min(92vw,720px)] max-h-[86vh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-background p-6 shadow-soft md:p-10",
          className,
        )}
      >
        <DialogPrimitive.Title className="font-serif text-2xl">{title}</DialogPrimitive.Title>
        <DialogPrimitive.Close
          className="absolute right-4 top-4 p-2 text-muted hover:text-foreground"
          aria-label="Close"
        >
          <X size={18} />
        </DialogPrimitive.Close>
        <div className="mt-6">{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
