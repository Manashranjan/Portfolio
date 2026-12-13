import { SplitSection } from "@/components/sections/split-section";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <SplitSection eyebrow="Skills" title="Tools I work with">
      <div className="space-y-8">
        {skillCategories.map((group) => (
          <div key={group.category}>
            <h3 className="font-heading text-sm font-semibold">{group.category}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="surface rounded-full px-4 py-1.5 text-sm text-muted-foreground">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SplitSection>
  );
}
