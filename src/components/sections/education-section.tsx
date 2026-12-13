import { SplitSection } from "@/components/sections/split-section";
import { Timeline } from "@/components/timeline";
import { education } from "@/data/education";

export function EducationSection() {
  if (education.length === 0) return null;

  return (
    <SplitSection eyebrow="Education" title="Academic background">
      <Timeline
        items={education.map((e) => ({
          title: e.degree,
          subtitle: e.institution,
          meta: e.location,
          period: `${e.start} — ${e.end}`,
          points: e.details,
        }))}
      />
    </SplitSection>
  );
}
