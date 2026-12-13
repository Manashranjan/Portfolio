import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig } from "@/lib/site-config";

export function AboutPreview() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="What I'm working on" href="/about" hrefLabel="More about me" />
        <BlurFade className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="surface p-6 md:col-span-2 md:row-span-2 sm:p-8">
            <h3 className="font-heading text-lg font-semibold">Research interests</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {siteConfig.researchInterests.map((interest) => (
                <li key={interest} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                  {interest}
                </li>
              ))}
            </ul>
          </div>
          <div className="surface p-6">
            <p className="eyebrow">Current role</p>
            <h3 className="mt-3 font-heading text-lg font-semibold">Project Research Assistant</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              AI-enabled handicraft ecosystem platform, IIT Kharagpur
            </p>
          </div>
          <Link href="/about" className="surface surface-hover group p-6">
            <p className="eyebrow">Before the Ph.D.</p>
            <h3 className="mt-3 font-heading text-lg font-semibold">M.Sc. Data Science</h3>
            <p className="mt-1 flex items-center justify-between gap-2 text-sm text-muted-foreground">
              NIST University · B.Sc. Mathematics
              <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </p>
          </Link>
        </BlurFade>
      </div>
    </section>
  );
}
