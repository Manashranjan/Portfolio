import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { siteConfig } from "@/lib/site-config";

export function ContactCta() {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <BlurFade>
        <div className="mx-auto max-w-6xl rounded-3xl bg-foreground px-6 py-16 text-background sm:px-12 sm:py-20">
          <h2 className="max-w-2xl text-balance font-heading text-4xl font-semibold tracking-tighter sm:text-6xl">
            Let&apos;s talk research.
          </h2>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-10 inline-flex max-w-full items-center gap-2 border-b border-background/30 pb-1 text-base font-medium break-all transition-colors hover:border-brand-pink-500 sm:text-2xl"
          >
            {siteConfig.email}
            <ArrowUpRight className="size-5 shrink-0" />
          </a>
          <p className="mt-6 text-sm text-background/70">
            Or use the{" "}
            <Link href="/contact" className="underline underline-offset-4">
              contact page
            </Link>
            .
          </p>
        </div>
      </BlurFade>
    </section>
  );
}
