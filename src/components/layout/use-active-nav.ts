"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/** Home page sections, mapped to the nav item each one belongs under. */
const sectionNav: Record<string, string> = {
  home: "/",
  research: "/about",
  experience: "/about",
  education: "/about",
  projects: "/projects",
  skills: "/projects",
  contact: "/contact",
};

export function useActiveNav() {
  const pathname = usePathname();
  const [inView, setInView] = React.useState("/");

  React.useEffect(() => {
    if (pathname !== "/") return;
    setInView("/");
    // A thin band across the upper-middle of the viewport decides which section is current.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setInView(sectionNav[entry.target.id]);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" }
    );
    for (const id of Object.keys(sectionNav)) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === "/") return inView;
  return pathname.startsWith("/projects") ? "/projects" : pathname;
}
