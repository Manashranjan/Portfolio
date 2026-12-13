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
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:pt-24">
      <div className="mx-auto max-w-4xl text-center">
        <BlurFade>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="text-gradient-heading mt-2 pb-1 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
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
