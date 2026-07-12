"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { BorderBeam } from "@/components/effects/border-beam";
import { TypingAnimation } from "@/components/effects/typing-animation";
import { ShimmerButton } from "@/components/effects/shimmer-button";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-24 pt-20 sm:px-6 sm:pt-28 lg:px-8">
      <AuroraBackground />

      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-foreground shadow-sm"
        >
          <Sparkles className="size-3.5 text-brand-pink-500" />
          Currently researching: {siteConfig.currentResearch}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 text-balance font-heading text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="text-gradient-brand">{siteConfig.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl"
        >
          {siteConfig.title}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {siteConfig.shortBio}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 flex h-7 items-center font-mono text-sm text-brand-pink-500 sm:text-base"
        >
          <TypingAnimation words={siteConfig.researchInterests} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <ShimmerButton href="/projects">
            View my work
            <ArrowRight className="size-4" />
          </ShimmerButton>
          <Button asChild variant="outline" size="lg" className="relative overflow-hidden rounded-full">
            <a href={siteConfig.resumeUrl} download>
              <Download className="size-4" />
              Download resume
              <BorderBeam duration={6} size={30} borderWidth={2} />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
