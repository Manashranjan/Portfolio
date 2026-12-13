/**
 * Single source of truth for personal / site-wide data.
 * Edit values here; pages, metadata and the sitemap read from this file.
 */

export const siteConfig = {
  name: "Manash Ranjan Nayak",
  initials: "",
  title: "AI Researcher — Machine Learning — Computer Vision",
  shortBio:
    "Ph.D. scholar in Computer Science & Engineering at IIT Kharagpur, interested in Document Visual Question Answering, Vision-Language Models and trustworthy AI.",
  location: "IIT Kharagpur, India",
  url: "https://manashranjan-profile.vercel.app",
  email: "manashranjan133@gmail.com",
  phone: "+91 9937648371",
  resumeUrl: "/resume.pdf",

  researchInterests: [
    "Document Visual Question Answering",
    "Vision-Language Models",
    "Document AI",
    "Multimodal Learning",
    "Trustworthy & Explainable AI",
    "Large Language Models",
    "Retrieval-Augmented Generation",
  ],

  links: {
    github: "https://github.com/Manashranjan",
    linkedin: "https://linkedin.com/in/manash-ranjan",
  },
} as const;

export const displayInitials =
  siteConfig.initials ||
  siteConfig.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
