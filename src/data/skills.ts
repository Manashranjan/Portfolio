export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Deep Learning",
    skills: ["PyTorch", "TensorFlow/Keras", "Hugging Face Transformers", "Vision Transformers", "CNNs"],
  },
  {
    category: "LLMs & NLP",
    skills: ["Prompt Engineering", "RAG", "Gemini / LLaMA APIs", "Structured Output Generation"],
  },
  {
    category: "Data Science",
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL", "Feature Engineering", "Model Evaluation"],
  },
  {
    category: "MLOps & Cloud",
    skills: ["MLflow", "DVC", "Docker", "GitHub Actions (CI/CD)", "AWS (EC2, S3)", "Linux"],
  },
  {
    category: "Web & Backend",
    skills: ["FastAPI", "React", "React Native (Expo)", "Next.js", "JavaScript", "TypeScript", "MongoDB"],
  },
  {
    category: "Mathematics",
    skills: ["Linear Algebra", "Probability & Statistics", "Optimization", "Numerical Methods"],
  },
  {
    category: "Tools",
    skills: ["Git", "LaTeX"],
  },
];
