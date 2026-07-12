import { SectionHeading } from "@/components/sections/section-heading";
import { Timeline } from "@/components/timeline";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />
        <div className="mt-10">
          <Timeline
            items={experience.map((e) => ({
              title: e.role,
              subtitle: e.organization,
              meta: e.location,
              period: `${e.start} — ${e.end}`,
              points: e.points,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
