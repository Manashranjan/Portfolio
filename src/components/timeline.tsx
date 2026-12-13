"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { BlurFade } from "@/components/effects/blur-fade";
import { GlowCard } from "@/components/effects/glow-card";

export interface TimelineItem {
  title: string;
  subtitle: string;
  meta?: string;
  period: string;
  points?: string[];
  stats?: string[];
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div ref={ref} className="relative">
      <motion.div
        aria-hidden
        style={{ scaleY: reduce ? 1 : scaleY }}
        className="absolute bottom-0 left-[7px] top-0 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#ec4899] to-[#8b5cf6]"
      />
      <ol className="space-y-5">
        {items.map((item, i) => (
          <BlurFade as="li" key={`${item.title}-${item.period}`} delay={i * 0.06} className="relative list-none pl-9">
            <span aria-hidden className="absolute left-0 top-7 flex size-4">
              {item.period.endsWith("Present") && (
                <span className="absolute inset-0 rounded-full bg-[#a855f7] opacity-60 motion-safe:animate-ping" />
              )}
              <span className="relative size-4 rounded-full bg-gradient-to-br from-[#ec4899] to-[#8b5cf6] shadow-[0_0_14px_rgba(168,85,247,0.9)]" />
            </span>
            <GlowCard className="p-5 sm:p-6">
              <div className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between sm:gap-4">
                <h3 className="font-heading text-base font-semibold">{item.title}</h3>
                <span className="chip shrink-0 !py-1 font-mono !text-xs text-muted-foreground">{item.period}</span>
              </div>
              <p className="mt-1 text-sm">
                <span className="text-gradient-brand font-semibold">{item.subtitle}</span>
                {item.meta && <span className="text-muted-foreground"> · {item.meta}</span>}
              </p>
              {item.stats && item.stats.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.stats.map((stat) => (
                    <li key={stat} className="chip !border-[#a855f7]/50 bg-gradient-to-r from-[#ec4899]/15 to-[#8b5cf6]/15 !py-1 !text-xs font-semibold">
                      {stat}
                    </li>
                  ))}
                </ul>
              )}
              {item.points && item.points.length > 0 && (
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {item.points.map((point) => (
                    <li key={point} className="relative pl-5 before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-gradient-to-br before:from-[#ec4899] before:to-[#8b5cf6]">
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </GlowCard>
          </BlurFade>
        ))}
      </ol>
    </div>
  );
}
