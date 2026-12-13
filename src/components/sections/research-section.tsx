import { SplitSection } from "@/components/sections/split-section";
import { siteConfig } from "@/lib/site-config";

export function ResearchSection() {
  return (
    <SplitSection eyebrow="Research" title="What I'm interested in" href="/about" hrefLabel="More about me">
      <ol className="divide-y divide-border">
        {siteConfig.researchInterests.map((interest, i) => (
          <li key={interest} className="group flex items-baseline gap-6 py-6 first:pt-0 last:pb-0">
            <span className="font-mono text-sm text-brand-pink-500">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-balance font-heading text-2xl font-medium tracking-tight text-muted-foreground transition-colors group-hover:text-foreground sm:text-4xl">
              {interest}
            </span>
          </li>
        ))}
      </ol>
    </SplitSection>
  );
}
