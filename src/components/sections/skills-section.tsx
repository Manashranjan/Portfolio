import { BrainCircuit, ChartLine, Cloud, Code2, MessagesSquare, Sigma, Wrench, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiDvc,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiLatex,
  SiLinux,
  SiNumpy,
  SiPandas,
  SiGithubactions,
  SiHuggingface,
  SiMlflow,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import { BlurFade } from "@/components/effects/blur-fade";
import { GlowCard } from "@/components/effects/glow-card";
import { SplitSection } from "@/components/sections/split-section";
import { skillCategories } from "@/data/skills";

const categoryIcons: Record<string, LucideIcon> = {
  "Deep Learning": BrainCircuit,
  "LLMs & NLP": MessagesSquare,
  "Data Science": ChartLine,
  "MLOps & Cloud": Cloud,
  "Web & Backend": Code2,
  Mathematics: Sigma,
  Tools: Wrench,
};

const logos: Record<string, IconType> = {
  PyTorch: SiPytorch,
  "TensorFlow/Keras": SiTensorflow,
  "Hugging Face Transformers": SiHuggingface,
  Python: SiPython,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  "Scikit-learn": SiScikitlearn,
  MLflow: SiMlflow,
  DVC: SiDvc,
  Docker: SiDocker,
  "GitHub Actions (CI/CD)": SiGithubactions,
  Linux: SiLinux,
  FastAPI: SiFastapi,
  React: SiReact,
  "React Native (Expo)": SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  MongoDB: SiMongodb,
  Git: SiGit,
  LaTeX: SiLatex,
};

export function SkillsSection() {
  return (
    <SplitSection id="skills" stacked eyebrow="Skills" title="Tools I work with">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((group, i) => {
          const Icon = categoryIcons[group.category] ?? Code2;
          return (
            <BlurFade key={group.category} delay={(i % 3) * 0.06} className="h-full">
              <GlowCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="icon-orb">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-heading font-semibold">{group.category}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const Logo = logos[skill];
                    return (
                      <li key={skill} className="chip chip-glow">
                        {Logo && <Logo aria-hidden className="size-3.5 shrink-0" />}
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </GlowCard>
            </BlurFade>
          );
        })}
      </div>
    </SplitSection>
  );
}
