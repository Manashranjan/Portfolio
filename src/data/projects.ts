export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  problemStatement: string;
  solution: string;
  architecture: string;
  techStack: string[];
  challenges?: string[];
  results: string[];
  researchImpact?: string;
  links: {
    github?: string;
    demo?: string;
    docs?: string;
  };
  featured?: boolean;
  year: number;
}

/**
 * Add real projects here as you build them — nothing fabricated goes in this file.
 * GitHub links are left empty until the real repo URLs are added.
 */
export const projects: Project[] = [
  {
    slug: "ml-pipeline-medical-imaging",
    title: "ML Pipeline for Medical Imaging (VGG16 + MLOps)",
    description:
      "An end-to-end medical imaging pipeline for chest cancer classification, built with a full MLOps workflow from data versioning through deployment.",
    image: "/projects/placeholder-1.svg",
    problemStatement:
      "Chest cancer classification from medical images needs to be both accurate and reproducible — a model that can't be retrained and verified the same way twice isn't trustworthy in a healthcare context.",
    solution:
      "Fine-tuned VGG16 (pretrained on ImageNet) for chest cancer classification, achieving 75% accuracy, with the full training and validation workflow made reproducible and automated.",
    architecture:
      "VGG16 feature extractor fine-tuned for classification; DVC handles data versioning, MLflow tracks experiments, and the trained model is containerized with Docker and deployed to AWS (EC2, S3).",
    techStack: ["Python", "TensorFlow/Keras", "DVC", "MLflow", "Docker", "AWS"],
    results: [
      "75% classification accuracy using VGG16 transfer learning",
      "Fully reproducible, automated training and validation workflow via DVC + MLflow",
    ],
    links: {
      github: "https://github.com/Manashranjan/End-to-End-Chest-Cancer-Classification-using-MLflow-DVC",
    },
    featured: true,
    year: 2025,
  },
  {
    slug: "visa-approval-prediction",
    title: "Visa Approval Prediction: End-to-End Project",
    description:
      "An end-to-end ML pipeline predicting visa approval outcomes, with model monitoring for production data drift.",
    image: "/projects/placeholder-2.svg",
    problemStatement:
      "Predicting visa approval outcomes from applicant data is a classification problem where model performance needs ongoing monitoring once deployed, since real-world data drifts over time.",
    solution:
      "Built and compared KNN, Random Forest, and XGBoost models, tuned via grid search and cross-validation, reaching 96% accuracy with a strong ROC-AUC score.",
    architecture:
      "A Scikit-learn training pipeline feeds the best-performing model into a monitoring layer that logs predictions and tracks data drift in production, backed by MongoDB.",
    techStack: ["Python", "Scikit-learn", "MongoDB", "GitHub"],
    results: [
      "96% accuracy with a strong ROC-AUC score after grid search and cross-validation across KNN, Random Forest, and XGBoost",
      "Model monitoring and logging in place to track prediction performance and data drift",
    ],
    links: {
      github: "https://github.com/Manashranjan/US-Visa-Prediction-Production-Ready-MLOPs-Project",
    },
    featured: true,
    year: 2024,
  },
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer (LLM-Powered)",
    description:
      "An LLM-powered tool that extracts structured information from resumes, evaluates candidate-role fit, and generates actionable feedback.",
    image: "/projects/placeholder-3.svg",
    problemStatement:
      "Manually reviewing a resume against a role's requirements is slow and inconsistent — extracting structured, comparable information from free-form resume text is the hard part.",
    solution:
      "Built a resume analysis tool using Google Gemini to extract structured candidate information, evaluate fit against a target role, and generate actionable improvement feedback.",
    architecture:
      "Prompt pipelines engineered for reliable structured (JSON) output from Gemini, integrated into an interactive web app for end-to-end resume review.",
    techStack: ["Python", "Gemini API"],
    results: ["Reliable structured JSON extraction integrated into a working interactive web app"],
    links: {
      github: "https://github.com/Manashranjan",
    },
    featured: true,
    year: 2024,
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
