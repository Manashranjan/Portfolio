export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string | "Present";
  details: string[];
  stats?: string[];
}

export const education: EducationEntry[] = [
  {
    degree: "Ph.D. Scholar, Computer Science & Engineering",
    institution: "IIT Kharagpur",
    location: "Kharagpur, India",
    start: "Dec 2026",
    end: "Present",
    details: [],
  },
  {
    degree: "M.Sc. in Data Science (SGPA: 9.8)",
    institution: "NIST University",
    location: "Odisha, India",
    start: "Sept 2024",
    end: "May 2026",
    details: [],
    stats: ["GATE DA 2026 · AIR 3475"],
  },
  {
    degree: "B.Sc. Mathematics (CGPA: 8.6)",
    institution: "Berhampur University",
    location: "Odisha, India",
    start: "Sept 2021",
    end: "Mar 2024",
    details: [],
  },
];
