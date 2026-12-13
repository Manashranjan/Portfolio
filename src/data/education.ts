export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string | "Present";
  details: string[];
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
    details: ["GATE Data Science & AI 2026 — Qualified, Score 470, AIR 3475"],
  },
  {
    degree: "B.Sc. Mathematics (CGPA: 8.6)",
    institution: "Berhampur University",
    location: "Odisha, India",
    start: "Sept 2021",
    end: "Mar 2024",
    details: [],
  },
  {
    degree: "+2 Science (88%)",
    institution: "Nayagarh Autonomous College",
    location: "Odisha, India",
    start: "2019",
    end: "2021",
    details: [],
  },
  {
    degree: "10th HSC (87%)",
    institution: "Board of Secondary Education, Odisha",
    location: "Odisha, India",
    start: "2018",
    end: "2019",
    details: [],
  },
];
