/**
 * Single source of truth for personal / site-wide data.
 * Replace every PLACEHOLDER value before shipping.
 */

export const siteConfig = {
  name: "Manash Ranjan Nayak",
  initials: "",
  title: "AI Researcher — Machine Learning — Computer Vision",
  shortBio:
    "I'm a Project Research Assistant at IIT Kharagpur, researching Document Visual Question Answering and Vision-Language Models, and building the full-stack platform they run on.",
  location: "IIT Kharagpur, India",
  url: "https://example.com",
  email: "babuli.ranjan.nayak@gmail.com",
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

  currentResearch:
    "Building an AI-enabled handicraft ecosystem platform at IIT Kharagpur, and researching Document VQA and Vision-Language Models.",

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
