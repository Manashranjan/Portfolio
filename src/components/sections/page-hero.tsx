import { AuroraBackground } from "@/components/effects/aurora-background";
import { BlurFade } from "@/components/effects/blur-fade";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-16 pt-20 sm:px-6 sm:pt-24 lg:px-8">
      <AuroraBackground className="opacity-70" />
      <div className="mx-auto max-w-4xl text-center">
        <BlurFade>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-pink-500">{eyebrow}</p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </BlurFade>
      </div>
    </section>
  );
}
