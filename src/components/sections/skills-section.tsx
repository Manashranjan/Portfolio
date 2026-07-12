import { BlurFade } from "@/components/effects/blur-fade";
import { BorderBeam } from "@/components/effects/border-beam";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="bg-secondary/40 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Skills" title="Tools I reach for" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, i) => (
            <BlurFade key={group.category} delay={i * 0.06}>
              <div className="glass-card relative h-full rounded-2xl p-6 shadow-sm">
                <BorderBeam duration={10} delay={i * 2} borderWidth={2} />
                <h3 className="font-heading text-sm font-semibold text-foreground">{group.category}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="rounded-full font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
