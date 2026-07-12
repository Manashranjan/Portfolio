"use client";

import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
}

export function BorderBeam({
  className,
  size = 200,
  duration = 8,
  delay = 0,
  colorFrom = "#ec4899",
  colorTo = "#dc2626",
  borderWidth = 2,
}: BorderBeamProps) {
  return (
    <div
      className={cn("border-beam-frame pointer-events-none absolute inset-0 rounded-[inherit]", className)}
      style={{ "--beam-border-width": `${borderWidth}px` } as React.CSSProperties}
    >
      <div
        className="absolute aspect-square animate-border-beam"
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            "--color-from": colorFrom,
            "--color-to": colorTo,
            "--duration": `${duration}s`,
            "--delay": `${-delay}s`,
            background: `linear-gradient(to left, var(--color-from), var(--color-to), color-mix(in oklch, var(--color-from) 40%, transparent))`,
            filter: `drop-shadow(0 0 4px ${colorFrom}) drop-shadow(0 0 8px ${colorTo})`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}
