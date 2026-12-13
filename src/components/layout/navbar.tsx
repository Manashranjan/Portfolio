"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { displayInitials, navItems } from "@/lib/site-config";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useActiveNav } from "@/components/layout/use-active-nav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const active = useActiveNav();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 50));

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-6 lg:px-8">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex items-center justify-between rounded-full border pl-6 pr-2 backdrop-blur-2xl transition-all duration-300",
          scrolled
            ? "h-13 max-w-3xl border-[var(--glass-line-strong)] bg-background/80 shadow-lg"
            : "h-15 max-w-5xl border-[var(--glass-line)] bg-[var(--glass-strong)]"
        )}
      >
        <Link href="/" className="font-heading text-lg font-bold tracking-tight">
          {displayInitials}
          <span className="text-gradient-brand">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active === item.href ? "page" : undefined}
                className={cn(
                  "relative isolate block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active === item.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                {active === item.href && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--glass-line-strong)] bg-gradient-to-r from-[#ec4899]/20 to-[#8b5cf6]/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            type="button"
            className="glass flex size-10 items-center justify-center rounded-full md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{ hidden: { opacity: 0, y: -8 }, visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.05 } } }}
            className="glass-strong absolute inset-x-4 top-full mt-2 solid p-3 md:hidden"
          >
            {navItems.map((item) => (
              <motion.li key={item.href} variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.href ? "page" : undefined}
                  className={cn(
                    "block rounded-2xl px-4 py-3 font-medium",
                    active === item.href ? "bg-gradient-to-r from-[#ec4899]/20 to-[#8b5cf6]/20" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
