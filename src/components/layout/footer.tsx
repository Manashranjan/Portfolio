"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { navItems, siteConfig } from "@/lib/site-config";

const socials = [
  { label: "GitHub", href: siteConfig.links.github, icon: FaGithub },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: FaLinkedin },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
];

export function Footer() {
  return (
    <footer className="px-4 pb-4 sm:px-6 lg:px-8">
      <div className="glass mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="font-heading text-lg font-bold">
            {siteConfig.name}
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-muted-foreground hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="btn-glass btn-icon"
              >
                <Icon className="size-4" />
              </a>
            ))}
            <button
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0 })}
              className="btn-glass btn-icon"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--glass-line)] pt-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind CSS, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
