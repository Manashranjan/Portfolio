import { SplitSection } from "@/components/sections/split-section";
import { ProjectCard } from "@/components/project-card";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  if (projects.length === 0) return null;

  return (
    <SplitSection id="projects" stacked eyebrow="Projects" title="Selected work" href="/projects" hrefLabel="All projects">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </SplitSection>
  );
}
