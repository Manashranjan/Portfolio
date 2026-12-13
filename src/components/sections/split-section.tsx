import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { cn } from "@/lib/utils";

/** Home page section: heading beside the content, or above it when `stacked`. */
export function SplitSection({
  id,
  eyebrow,
  title,
  href,
  hrefLabel,
  stacked = false,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  href?: string;
  hrefLabel?: string;
  stacked?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className={cn("mx-auto grid max-w-6xl gap-8", !stacked && "lg:grid-cols-[16rem_1fr] lg:gap-12")}>
        <header className={cn(!stacked && "lg:sticky lg:top-28 lg:self-start")}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="text-gradient-heading mt-3 pb-1 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {href && (
            <Link
              href={href}
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {hrefLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </header>
        <BlurFade className="min-w-0">{children}</BlurFade>
      </div>
    </section>
  );
}
