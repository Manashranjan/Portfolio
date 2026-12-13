export interface ExperienceEntry {
  role: string;
  organization: string;
  location: string;
  start: string;
  end: string | "Present";
  points: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Project Research Assistant",
    organization: "IIT Kharagpur",
    location: "Kharagpur, India",
    start: "May 2026",
    end: "Present",
    points: [
      "Developing an AI-enabled handicraft ecosystem platform under a Ministry of Textiles funded Centre of Excellence",
      "Building and deploying full-stack services with React, Next.js, a FastAPI backend, and MongoDB, containerized with Docker and delivered via GitHub Actions CI/CD pipelines on Linux servers",
    ],
  },
  {
    role: "Software Development Engineer (Project-Based)",
    organization: "Aspire InfoLabs",
    location: "Hyderabad, India",
    start: "Oct 2025",
    end: "Jan 2026",
    points: [
      "Built a real-time meeting-analysis pipeline combining Vosk (speech-to-text), pyannote.audio (speaker diarization), and LLaMA-3.1 via the Groq API (automatic summarization)",
      "Designed an asynchronous processing architecture that delivers transcripts and summaries in near real time",
    ],
  },
];
