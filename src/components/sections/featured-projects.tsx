import { SplitSection } from "@/components/sections/split-section";
import { ProjectCard } from "@/components/project-card";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  if (projects.length === 0) return null;

  return (
    <SplitSection eyebrow="Projects" title="Selected work" href="/projects" hrefLabel="All projects">
      <div className="space-y-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </SplitSection>
  );
}
