"use client";

import * as React from "react";
import Link from "next/link";
import { BorderBeam } from "@/components/effects/border-beam";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
}

export function ShimmerButton({ className, children, href, ...props }: ShimmerButtonProps) {
  const content = (
    <span
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-pink-500 to-brand-pink-400 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(236,72,153,0.6)] transition-transform hover:scale-[1.02] active:scale-[0.98]",
        className
      )}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span
        aria-hidden
        className="animate-shimmer-slide absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/30 blur-sm"
      />
      <BorderBeam duration={6} size={26} borderWidth={2.5} colorFrom="#ffffff" colorTo="#fef08a" />
    </span>
  );

  if (href) {
    return (
      <Link href={href} {...(props as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </Link>
    );
  }

  return (
    <button {...props} className="rounded-full">
      {content}
    </button>
  );
}
