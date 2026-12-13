import { SplitSection } from "@/components/sections/split-section";
import { Timeline } from "@/components/timeline";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <SplitSection id="experience" eyebrow="Experience" title="Where I've worked">
      <Timeline
        items={experience.map((e) => ({
          title: e.role,
          subtitle: e.organization,
          meta: e.location,
          period: `${e.start} — ${e.end}`,
          points: e.points,
        }))}
      />
    </SplitSection>
  );
}
