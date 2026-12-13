"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function CopyEmailButton() {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <>
      <button type="button" onClick={copy} aria-label={`Copy email address ${siteConfig.email}`} className="btn-glass max-w-full !px-4">
        <Copy className="size-4 shrink-0" />
        <span className="truncate">{siteConfig.email}</span>
      </button>
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center">
        <AnimatePresence>
          {copied && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="glass-strong flex items-center gap-2 !rounded-full solid px-5 py-2.5 text-sm font-medium"
            >
              <Check className="size-4 text-emerald-500" />
              Copied!
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
