"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const reduceMotion = useReducedMotion();

  // Feeds the .spotlight glow its cursor position.
  const trackPointer = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      onPointerMove={trackPointer}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="surface surface-hover spotlight group flex flex-col overflow-hidden"
    >
      {project.image && (
        <div className="relative aspect-[16/10]">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
          <span>{String(index + 1).padStart(2, "0")}</span>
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
        </div>
        <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <p className="mt-5 font-mono text-xs leading-relaxed text-muted-foreground">
          {project.techStack.join(" · ")}
        </p>
        <Link
          href={`/projects/${project.slug}`}
          className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-brand-pink-500"
        >
          Read case study
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
