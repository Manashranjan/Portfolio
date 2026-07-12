"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Compass, FolderGit2, Mail, User } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { siteConfig } from "@/lib/site-config";

const pages = [
  { label: "Home", href: "/", icon: Compass },
  { label: "About", href: "/about", icon: User },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Contact", href: "/contact", icon: Mail },
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onOpenChange]);

  const go = (href: string) => {
    router.push(href);
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Command menu" description="Jump to a page or link">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          {pages.map((p) => (
            <CommandItem key={p.href} onSelect={() => go(p.href)}>
              <p.icon className="size-4" />
              {p.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Links">
          <CommandItem onSelect={() => window.open(siteConfig.links.github, "_blank")}>
            <FaGithub className="size-4" />
            GitHub
          </CommandItem>
          <CommandItem onSelect={() => window.open(siteConfig.links.linkedin, "_blank")}>
            <FaLinkedin className="size-4" />
            LinkedIn
          </CommandItem>
          <CommandItem onSelect={() => window.open(`mailto:${siteConfig.email}`, "_blank")}>
            <Mail className="size-4" />
            Email
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
