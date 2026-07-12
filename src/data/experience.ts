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
      "Building and deploying full-stack services with React, Next.js, Node.js, and MongoDB, containerized with Docker and delivered via GitHub Actions CI/CD pipelines on Linux servers",
      "Conducting research in Document Visual Question Answering (DocVQA) and Vision-Language Models, and preparing manuscripts for publication",
    ],
  },
  {
    role: "Project-Based Collaboration (SDE)",
    organization: "Aspire InfoLabs",
    location: "Hyderabad, India",
    start: "Oct 2025",
    end: "Jan 2026",
    points: [
      "Developed a real-time meeting analysis pipeline integrating Vosk for speech-to-text transcription, pyannote.audio for speaker diarization, and LLaMA-3.1 via the Groq API for automated summarization",
      "Designed an asynchronous processing architecture enabling near real-time transcription and summarization, significantly reducing manual meeting documentation effort",
    ],
  },
];
