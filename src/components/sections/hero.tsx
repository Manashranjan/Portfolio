"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { Magnetic } from "@/components/effects/magnetic";
import { TypingAnimation } from "@/components/effects/typing-animation";
import { siteConfig } from "@/lib/site-config";

/** Swap the hero photo here. */
const PHOTO = "/images/profile.jpg";

const item = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } };

const socials = [
  { label: "GitHub", href: siteConfig.links.github, icon: FaGithub },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: FaLinkedin },
];

export function Hero() {
  return (
    <section id="home" className="px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <div className="relative mx-auto w-52 sm:w-72 lg:order-2 lg:w-full">
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.45),transparent)]" />
          <div className="conic-frame">
            <div className="relative aspect-square overflow-hidden rounded-[calc(2rem-2px)] bg-white">
              <Image src={PHOTO} alt={siteConfig.name} fill priority className="object-cover object-top" sizes="(min-width: 1024px) 22rem, 18rem" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#4c1d95]/55 via-transparent to-[#ec4899]/10" />
            </div>
          </div>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.08 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.p variants={item} className="chip eyebrow">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Ph.D. Scholar · IIT Kharagpur
          </motion.p>

          <h1 aria-label={siteConfig.name} className="mt-6 font-heading text-5xl font-semibold tracking-tighter sm:text-7xl">
            {siteConfig.name.split(" ").map((word) => (
              <motion.span key={word} aria-hidden variants={item} className="text-gradient-heading mr-[0.22em] inline-block pb-1">
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p variants={item} className="mt-5 text-balance text-lg text-muted-foreground">
            Ph.D. Scholar in <span className="text-gradient-brand font-medium">Computer Science &amp; Engineering</span> at IIT Kharagpur
          </motion.p>

          <motion.div variants={item} className="glass mt-6 flex min-h-11 max-w-full items-center gap-3 !rounded-2xl px-4 py-2 text-left font-mono text-xs sm:text-sm">
            <span aria-hidden className="text-muted-foreground">&gt;_</span>
            <TypingAnimation words={siteConfig.researchInterests} />
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Magnetic>
              <Link href="/projects" className="btn-gradient">
                View projects
                <ArrowRight className="size-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={siteConfig.resumeUrl} download className="btn-glass">
                <Download className="size-4" />
                Resume
              </a>
            </Magnetic>
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="btn-glass btn-icon">
                <Icon className="size-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <a href="#research" aria-label="Scroll to research" className="mx-auto mt-14 flex w-fit text-muted-foreground hover:text-foreground">
        <ChevronDown className="size-6 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}
