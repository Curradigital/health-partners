import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  label?: string;
  className?: string;
};

/**
 * Stand-in for real photography that hasn't been shot/sourced yet. Renders as
 * plain CSS (no <img>, no network request) so it can't 404 or fail to load —
 * swap for a real `next/image` once photography is available.
 */
export function ImagePlaceholder({ label = "Photo placeholder", className }: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-border bg-muted text-center",
        className,
      )}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, var(--color-border) 0px, var(--color-border) 1px, transparent 1px, transparent 12px)",
      }}
    >
      <ImageIcon className="h-8 w-8 text-muted-foreground/60" strokeWidth={1.5} />
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground/60">{label}</span>
    </div>
  );
}
