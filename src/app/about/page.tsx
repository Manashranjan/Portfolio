import type { Metadata } from "next";
import Image from "next/image";
import { Heart, PenLine } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { BlurFade } from "@/components/effects/blur-fade";
import { BorderBeam } from "@/components/effects/border-beam";
import { EmptyState } from "@/components/empty-state";
import { siteConfig } from "@/lib/site-config";
import { biography, personalInterests } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description: "Biography and background.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Me"
        title="The person behind the work"
        description="A bit about my background and how I got here."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 sm:grid-cols-[14rem_1fr] sm:items-start">
          <BlurFade className="mx-auto sm:mx-0">
            <div className="glass-card relative aspect-square w-48 overflow-hidden rounded-3xl shadow-sm sm:w-full">
              <Image
                src="/images/profile.jpg"
                alt={siteConfig.name}
                fill
                className="object-cover"
                sizes="14rem"
              />
              <BorderBeam duration={10} borderWidth={2.5} />
            </div>
          </BlurFade>

          <div className="space-y-5">
            {biography.length === 0 ? (
              <EmptyState
                icon={PenLine}
                title="Bio coming soon"
                description="I'm still writing this in my own words — check back soon."
              />
            ) : (
              biography.map((paragraph, i) => (
                <BlurFade key={i} delay={i * 0.06}>
                  <p className="leading-relaxed text-muted-foreground">{paragraph}</p>
                </BlurFade>
              ))
            )}
          </div>
        </div>
      </section>

      {personalInterests.length > 0 && (
        <section className="bg-secondary/40 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <SectionHeading eyebrow="Beyond Work" title="Personal interests" />
            <BlurFade delay={0.06}>
              <div className="mt-8 flex flex-wrap gap-3">
                {personalInterests.map((interest) => (
                  <span
                    key={interest}
                    className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground shadow-sm"
                  >
                    <Heart className="size-3.5 text-brand-pink-500" />
                    {interest}
                  </span>
                ))}
              </div>
            </BlurFade>
          </div>
        </section>
      )}
    </>
  );
}
