import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";

/** Home page layout: a heading that stays in view beside its scrolling content. */
export function SplitSection({
  eyebrow,
  title,
  href,
  hrefLabel,
  children,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  hrefLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 border-t border-border py-16 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:py-24">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight">{title}</h2>
          {href && (
            <Link
              href={href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-brand-pink-500"
            >
              {hrefLabel}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </header>
        <BlurFade className="min-w-0">{children}</BlurFade>
      </div>
    </section>
  );
}
