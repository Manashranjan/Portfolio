import { BookOpenText, Bot, BriefcaseBusiness, Eye, FileSearch, FileText, GraduationCap, Layers, ShieldCheck, type LucideIcon } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { GlowCard } from "@/components/effects/glow-card";
import { SplitSection } from "@/components/sections/split-section";
import { siteConfig } from "@/lib/site-config";

const icons: LucideIcon[] = [FileSearch, FileText, Eye, Layers, ShieldCheck, Bot, BookOpenText];

const sideCards = [
  {
    eyebrow: "Current role",
    title: "Project Research Assistant",
    body: "AI-enabled handicraft ecosystem platform, IIT Kharagpur",
    icon: BriefcaseBusiness,
  },
  {
    eyebrow: "Before the Ph.D.",
    title: "M.Sc. Data Science",
    body: "NIST University",
    icon: GraduationCap,
  },
];

export function ResearchSection() {
  return (
    <SplitSection id="research" stacked eyebrow="Research" title="What I'm interested in" href="/about" hrefLabel="More about me">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <GlowCard className="p-6 sm:p-8">
          <h3 className="font-heading text-lg font-semibold">Research interests</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {siteConfig.researchInterests.map((interest, i) => {
              const Icon = icons[i % icons.length];
              return (
                <BlurFade as="li" key={interest} delay={i * 0.08} className="list-none [&>span]:h-full">
                  <span className="chip gradient-border-hover w-full !gap-4 !rounded-2xl !p-3 text-base font-medium">
                    <span className="icon-orb">
                      <Icon className="size-5" />
                    </span>
                    {interest}
                  </span>
                </BlurFade>
              );
            })}
          </ul>
        </GlowCard>
        <div className="grid gap-4">
          {sideCards.map(({ eyebrow, title, body, icon: Icon }, i) => (
            <BlurFade key={eyebrow} delay={(i + 1) * 0.1} className="h-full">
              <GlowCard className="flex h-full gap-4 p-6">
                <span className="icon-orb">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="eyebrow">{eyebrow}</p>
                  <h3 className="mt-2 font-heading text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{body}</p>
                </div>
              </GlowCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </SplitSection>
  );
}
