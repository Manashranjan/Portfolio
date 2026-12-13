import { cn } from "@/lib/utils";

/** A single still, faint pink wash. Depth without movement. */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,color-mix(in_oklch,var(--brand-pink-400)_16%,transparent),transparent_70%)]",
        className
      )}
    />
  );
}
