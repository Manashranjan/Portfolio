import type { Metadata } from "next";
import { Hammer } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectCard } from "@/components/project-card";
import { EmptyState } from "@/components/empty-state";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Systems built end-to-end, from problem framing to production.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Things I've built"
        description="Each project includes the problem, the approach, and what actually happened when it shipped."
      />
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        {projects.length === 0 ? (
          <EmptyState
            icon={Hammer}
            title="Nothing published here yet"
            description="I'm still writing up the first case study. Check back soon."
          />
        ) : (
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} heading="h2" />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
