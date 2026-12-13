import { SectionHeading } from "@/components/sections/section-heading";
import { Timeline } from "@/components/timeline";
import { education } from "@/data/education";

export function EducationSection() {
  if (education.length === 0) return null;

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="mt-10">
          <Timeline
            items={education.map((e) => ({
              title: e.degree,
              subtitle: e.institution,
              meta: e.location,
              period: `${e.start} — ${e.end}`,
              points: e.details,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
