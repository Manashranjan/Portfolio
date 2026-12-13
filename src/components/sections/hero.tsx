"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { TypingAnimation } from "@/components/effects/typing-animation";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative isolate px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <AuroraBackground />
      <MotionConfig reducedMotion="user">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_18rem]"
        >
          <div>
            <p className="eyebrow">Ph.D. Scholar · IIT Kharagpur</p>
            <h1 className="mt-5 text-balance font-heading text-5xl font-semibold tracking-tighter sm:text-6xl lg:text-7xl">
              {siteConfig.name}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {siteConfig.shortBio}
            </p>
            <div className="mt-5 flex min-h-12 items-center font-mono text-sm text-brand-pink-500">
              <TypingAnimation words={siteConfig.researchInterests} />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-11 rounded-full bg-foreground px-6 text-background hover:bg-foreground/85">
                <Link href="/projects">
                  View projects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 rounded-full px-6">
                <a href={siteConfig.resumeUrl} download>
                  <Download className="size-4" />
                  Resume
                </a>
              </Button>
            </div>
          </div>
          <div className="relative order-first aspect-square w-40 overflow-hidden rounded-3xl border border-border md:order-none md:w-full">
            <Image
              src="/images/profile.jpg"
              alt={siteConfig.name}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 768px) 18rem, 10rem"
            />
          </div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
