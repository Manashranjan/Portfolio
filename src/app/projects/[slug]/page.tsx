import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { BlurFade } from "@/components/effects/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const sections = [
    { title: "Problem Statement", body: project.problemStatement },
    { title: "Solution", body: project.solution },
    { title: "Architecture", body: project.architecture },
  ].filter((s): s is { title: string; body: string } => Boolean(s.body));

  return (
    <article className="px-4 py-16 lg:py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>

        <BlurFade>
          <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight">{project.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="rounded-full font-normal">{tech}</Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.github && (
              <Button asChild variant="outline" className="rounded-full">
                <a href={project.links.github} target="_blank" rel="noreferrer">
                  <FaGithub className="size-4" /> GitHub
                </a>
              </Button>
            )}
            {project.links.demo && (
              <Button asChild variant="outline" className="rounded-full">
                <a href={project.links.demo} target="_blank" rel="noreferrer">
                  <ExternalLink className="size-4" /> Live demo
                </a>
              </Button>
            )}
            {project.links.docs && (
              <Button asChild variant="outline" className="rounded-full">
                <a href={project.links.docs} target="_blank" rel="noreferrer">
                  <FileText className="size-4" /> Documentation
                </a>
              </Button>
            )}
          </div>
        </BlurFade>

        {project.image && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
            <Image src={project.image} alt={`${project.title} preview`} fill className="object-cover" priority />
          </div>
        )}

        <div className="mt-12 space-y-10">
          {sections.map((s, i) => (
            <BlurFade key={s.title} delay={i * 0.05}>
              <h2 className="font-heading text-2xl font-bold tracking-tight">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            </BlurFade>
          ))}

          {project.challenges && project.challenges.length > 0 && (
            <BlurFade>
              <h2 className="font-heading text-2xl font-bold tracking-tight">Challenges</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                {project.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </BlurFade>
          )}

          {project.results.length > 0 && (
            <BlurFade>
              <h2 className="font-heading text-2xl font-bold tracking-tight">Results</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                {project.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </BlurFade>
          )}

          {project.researchImpact && (
            <BlurFade>
              <h2 className="font-heading text-2xl font-bold tracking-tight">Research Impact</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.researchImpact}</p>
            </BlurFade>
          )}
        </div>
      </div>
    </article>
  );
}
