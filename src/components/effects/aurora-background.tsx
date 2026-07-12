"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Layered, mouse-reactive aurora + grid backdrop. Calm and subtle by design —
 * meant to sit behind hero/section content, not compete with it.
 */
export function AuroraBackground({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mouse-x", `${x}%`);
    el.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className
      )}
      style={{ "--mouse-x": "50%", "--mouse-y": "20%" } as React.CSSProperties}
    >
      {/* animated grid */}
      <div
        className="absolute inset-0 animate-grid-pulse [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      {/* floating gradient orbs */}
      <div className="animate-aurora-1 absolute left-[10%] top-[-10%] size-[36rem] rounded-full bg-brand-pink-400/25 blur-[100px]" />
      <div className="animate-aurora-2 absolute right-[5%] top-[10%] size-[30rem] rounded-full bg-brand-pink-500/20 blur-[110px]" />
      <div className="animate-aurora-3 absolute bottom-[-15%] left-[30%] size-[34rem] rounded-full bg-rose-300/25 blur-[120px] dark:bg-rose-500/15" />

      {/* mouse-reactive glow */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 md:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), color-mix(in oklch, var(--brand-pink-500) 12%, transparent), transparent 65%)",
        }}
      />

      {/* base gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
