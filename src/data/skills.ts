export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: ["PyTorch", "TensorFlow", "Transformers", "Vision Transformers", "LLMs", "RAG", "Scikit-learn"],
  },
  {
    category: "MLOps & Cloud",
    skills: ["MLflow", "DVC", "Docker", "GitHub Actions", "AWS"],
  },
  {
    category: "Programming & Web",
    skills: ["Python", "TypeScript", "SQL", "React", "Next.js", "Node.js", "MongoDB"],
  },
];
