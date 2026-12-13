export interface Project {
  slug: string;
  title: string;
  description: string;
  image?: string;
  problemStatement?: string;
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
  year?: number;
}

/**
 * Add real projects here as you build them — nothing fabricated goes in this file.
 * GitHub links are left empty until the real repo URLs are added.
 */
export const projects: Project[] = [
  {
    slug: "craft-setu",
    title: "Craft Setu",
    description:
      "A web and mobile platform for Indian artisans and designers, built from a single React Native codebase with support for 8 languages. Role: Full-Stack Developer.",
    solution:
      "Secured user data with JWT authentication, bcrypt password hashing, rate limiting and keyed hashing of mobile numbers. Integrated the Gemini API for voice and photo form filling, helping artisans add details with less typing.",
    architecture: "A single React Native (Expo) codebase for web and mobile, with a modular FastAPI and MongoDB backend.",
    techStack: ["React Native (Expo)", "FastAPI", "MongoDB", "Gemini API"],
    results: [],
    links: { demo: "https://ai-craftkgp.in" },
    featured: true,
  },
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer (LLM-Powered)",
    description:
      "An LLM-powered tool that extracts structured information from resumes, evaluates candidate-role fit, and generates actionable feedback.",
    problemStatement:
      "Manually reviewing a resume against a role's requirements is slow and inconsistent — extracting structured, comparable information from free-form resume text is the hard part.",
    solution:
      "Built a resume analysis tool using Google Gemini to extract structured candidate information, evaluate fit against a target role, and generate actionable improvement feedback.",
    architecture:
      "Prompt pipelines engineered for reliable structured (JSON) output from Gemini, integrated into an interactive web app for end-to-end resume review.",
    techStack: ["Python", "Gemini API"],
    results: ["Reliable structured JSON extraction integrated into a working interactive web app"],
    links: {},
    year: 2024,
    featured: true,
  },
  {
    slug: "ml-pipeline-medical-imaging",
    title: "Chest Cancer Classification (Medical Imaging)",
    description:
      "An end-to-end medical imaging pipeline for chest cancer classification, built with a full MLOps workflow from data versioning through deployment.",
    problemStatement:
      "Chest cancer classification from medical images needs to be both accurate and reproducible — a model that can't be retrained and verified the same way twice isn't trustworthy in a healthcare context.",
    solution:
      "Fine-tuned VGG16 (pretrained on ImageNet) for chest cancer classification, reaching 75% test accuracy, with the full training and validation workflow made reproducible and automated.",
    architecture:
      "VGG16 feature extractor fine-tuned for classification; DVC handles data versioning, MLflow tracks experiments, and the trained model is containerized with Docker and deployed to AWS (EC2, S3).",
    techStack: ["Python", "TensorFlow/Keras", "DVC", "MLflow", "Docker", "AWS"],
    results: [
      "75% test accuracy using VGG16 transfer learning",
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
    year: 2024,
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
