"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const item = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } };

const socials = [
  { label: "GitHub", href: siteConfig.links.github, icon: FaGithub },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: FaLinkedin },
];

export function Hero() {
  return (
    <section className="relative isolate px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
      <AuroraBackground />
      <MotionConfig reducedMotion="user">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.08 }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.div variants={item} className="relative size-28 overflow-hidden rounded-full ring-1 ring-border ring-offset-4 ring-offset-background">
            <Image src="/images/profile.jpg" alt={siteConfig.name} fill priority className="object-cover" sizes="7rem" />
          </motion.div>
          <motion.h1 variants={item} className="mt-10 text-balance font-heading text-5xl font-semibold tracking-tighter sm:text-7xl lg:text-8xl">
            {siteConfig.name}
          </motion.h1>
          <motion.p variants={item} className="mt-6 text-balance text-lg text-muted-foreground sm:text-xl">
            Ph.D. Scholar in <span className="text-gradient-brand font-medium">Computer Science &amp; Engineering</span> at IIT Kharagpur
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-3">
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
            {socials.map(({ label, href, icon: Icon }) => (
              <Button key={label} asChild variant="outline" className="size-11 rounded-full">
                <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon className="size-4" />
                </a>
              </Button>
            ))}
          </motion.div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}
