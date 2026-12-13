import { SplitSection } from "@/components/sections/split-section";
import { Timeline } from "@/components/timeline";
import { education } from "@/data/education";

export function EducationSection() {
  if (education.length === 0) return null;

  return (
    <SplitSection id="education" eyebrow="Education" title="Academic background">
      <Timeline
        items={education.map((e) => ({
          // "M.Sc. ... (SGPA: 9.8)" shows as a title plus a "SGPA 9.8" pill.
          title: e.degree.replace(/\s*\([^)]*GPA[^)]*\)/, ""),
          stats: [...(e.degree.match(/[SC]GPA: [\d.]+/g) ?? []).map((s) => s.replace(":", "")), ...(e.stats ?? [])],
          subtitle: e.institution,
          meta: e.location,
          period: `${e.start} — ${e.end}`,
          points: e.details,
        }))}
      />
    </SplitSection>
  );
}
