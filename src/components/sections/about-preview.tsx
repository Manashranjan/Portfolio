import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { BorderBeam } from "@/components/effects/border-beam";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function AboutPreview() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <BlurFade>
          <div className="glass-card relative aspect-square w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-br from-brand-pink-100 to-brand-pink-400/40 shadow-sm">
            <Image
              src="/images/profile.jpg"
              alt={siteConfig.name}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 24rem, 100vw"
            />
            <BorderBeam duration={10} size={280} borderWidth={2.5} />
          </div>
        </BlurFade>
        <BlurFade delay={0.1}>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-pink-500">About Me</p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {siteConfig.title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{siteConfig.shortBio}</p>
          <Button asChild variant="outline" className="mt-6 rounded-full">
            <Link href="/about">
              More about me
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </BlurFade>
      </div>
    </section>
  );
}
