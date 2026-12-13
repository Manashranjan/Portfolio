"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { BlurFade } from "@/components/effects/blur-fade";
import { GlowCard } from "@/components/effects/glow-card";
import type { Project } from "@/data/projects";

// Each header sketches how the project works, using only facts from its write-up.
const visuals: Record<string, { flow: string[]; mesh: string }> = {
  "craft-setu": {
    flow: ["React Native app", "FastAPI", "MongoDB"],
    mesh: "bg-[radial-gradient(at_25%_25%,#14b8a655,transparent_60%),radial-gradient(at_75%_75%,#ec489955,transparent_60%)]",
  },
  "ai-resume-analyzer": {
    flow: ["Resume", "Gemini", "JSON", "Feedback"],
    mesh: "bg-[radial-gradient(at_30%_70%,#f59e0b44,transparent_60%),radial-gradient(at_75%_25%,#ec489955,transparent_60%)]",
  },
  "ml-pipeline-medical-imaging": {
    flow: ["DVC data", "VGG16", "MLflow", "Docker on AWS"],
    mesh: "bg-[radial-gradient(at_20%_20%,#ec489955,transparent_60%),radial-gradient(at_80%_80%,#8b5cf655,transparent_60%)]",
  },
  "visa-approval-prediction": {
    flow: ["Scikit-learn training", "Best model", "Drift monitoring"],
    mesh: "bg-[radial-gradient(at_80%_20%,#3b82f655,transparent_60%),radial-gradient(at_20%_80%,#8b5cf655,transparent_60%)]",
  },
};

export function ProjectCard({
  project,
  index = 0,
  heading: Heading = "h3",
}: {
  project: Project;
  index?: number;
  heading?: "h2" | "h3";
}) {
  const visual = visuals[project.slug];

  return (
    <BlurFade delay={(index % 3) * 0.08} className="h-full">
      <article className="h-full">
        <GlowCard tilt className="group flex h-full flex-col overflow-hidden">
          <div className={`relative flex h-44 items-center justify-center overflow-hidden border-b border-[var(--glass-line)] px-5 ${visual?.mesh ?? ""}`}>
            {project.image ? (
              <Image src={project.image} alt={`${project.title} preview`} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
            ) : (
              <ol aria-label="How it works" className="flex flex-col items-center">
                {visual?.flow.map((step, i) => (
                  <li key={step} className="flex flex-col items-center">
                    {i > 0 && <span aria-hidden className="h-2.5 w-px bg-foreground/35" />}
                    <span className="chip solid !py-0.5 font-mono !text-[0.7rem] whitespace-nowrap">{step}</span>
                  </li>
                ))}
              </ol>
            )}
            <span aria-hidden className="absolute -top-2 right-3 font-heading text-7xl font-bold text-transparent opacity-20 [-webkit-text-stroke:1px_var(--foreground)]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <Heading className="font-heading text-lg font-semibold tracking-tight">{project.title}</Heading>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <li key={tech} className="chip !px-2.5 !py-1 !text-xs text-muted-foreground">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between gap-3 pt-6">
              <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <span className="text-gradient-brand">Read case study</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} website`} className="btn-glass btn-icon">
                  <ExternalLink className="size-4" />
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} className="btn-glass btn-icon">
                  <FaGithub className="size-4" />
                </a>
              )}
            </div>
          </div>
        </GlowCard>
      </article>
    </BlurFade>
  );
}
