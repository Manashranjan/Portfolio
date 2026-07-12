"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { BorderBeam } from "@/components/effects/border-beam";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="glass-card group relative flex flex-col overflow-hidden rounded-2xl shadow-sm transition-transform hover:-translate-y-1"
    >
      <BorderBeam duration={10} delay={index * 2} borderWidth={2} />

      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-foreground">{project.title}</h3>
          <span className="shrink-0 text-xs text-muted-foreground">{project.year}</span>
        </div>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="rounded-full font-normal">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4 border-t border-border pt-4 text-sm">
          <Link
            href={`/projects/${project.slug}`}
            className="font-medium text-brand-pink-500 hover:text-brand-pink-400"
          >
            Read case study
          </Link>
          <div className="ml-auto flex items-center gap-3 text-muted-foreground">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="hover:text-foreground"
              >
                <FaGithub className="size-4" />
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="hover:text-foreground"
              >
                <ExternalLink className="size-4" />
              </a>
            )}
            {project.links.docs && (
              <a
                href={project.links.docs}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} documentation`}
                className="hover:text-foreground"
              >
                <FileText className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
