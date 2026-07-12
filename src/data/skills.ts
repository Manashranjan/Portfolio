export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Transformers",
      "Vision Transformers",
      "CNNs",
      "Transfer Learning",
      "LLMs",
      "Prompt Engineering",
      "RAG",
    ],
  },
  {
    category: "Data Science",
    skills: ["Pandas", "NumPy", "Data Analysis", "Feature Engineering", "Model Evaluation", "Data Pipelines"],
  },
  {
    category: "Mathematics",
    skills: [
      "Calculus",
      "Probability & Statistics",
      "Linear Algebra",
      "Linear Programming",
      "Numerical Methods",
      "Differential Equations",
    ],
  },
  {
    category: "MLOps & Cloud",
    skills: ["MLflow", "DVC", "Docker", "GitHub Actions", "CI/CD", "AWS (EC2, S3)", "Ubuntu Linux"],
  },
  {
    category: "Programming & Web",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "Go (basic)", "React", "Next.js", "Node.js", "Express", "MongoDB"],
  },
  {
    category: "Certifications",
    skills: ["Data Science Methodology (IBM)", "Natural Language Processing in Python (Udemy)"],
  },
];
