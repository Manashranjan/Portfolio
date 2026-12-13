import { BlurFade } from "@/components/effects/blur-fade";
import { SectionHeading } from "@/components/sections/section-heading";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Skills" title="Tools I work with" />
        <BlurFade>
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {skillCategories.map((group) => (
              <div key={group.category} className="grid gap-2 py-5 md:grid-cols-[16rem_1fr] md:gap-8">
                <dt className="font-heading text-sm font-semibold">{group.category}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{group.skills.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </BlurFade>
      </div>
    </section>
  );
}
