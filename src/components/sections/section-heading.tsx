import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  hrefLabel = "View all",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  className?: string;
}) {
  return (
    <BlurFade className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div>
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-pink-500">{eyebrow}</p>
        )}
        <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand-pink-500"
        >
          {hrefLabel}
          <ArrowRight className="size-4" />
        </Link>
      )}
    </BlurFade>
  );
}
