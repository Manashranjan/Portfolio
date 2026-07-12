import { BlurFade } from "@/components/effects/blur-fade";

export interface TimelineItem {
  title: string;
  subtitle: string;
  meta?: string;
  period: string;
  points?: string[];
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative border-l border-border">
      {items.map((item, i) => (
        <BlurFade
          as="li"
          key={`${item.title}-${item.period}`}
          delay={i * 0.06}
          className="relative mb-10 list-none pl-6 last:mb-0"
        >
          <span className="absolute left-0 top-1.5 size-3 -translate-x-1/2 rounded-full border-2 border-background bg-brand-pink-500" />
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-heading text-base font-semibold text-foreground">{item.title}</h3>
            <span className="text-xs font-medium text-muted-foreground">{item.period}</span>
          </div>
          <p className="text-sm text-brand-pink-500">
            {item.subtitle}
            {item.meta && <span className="text-muted-foreground"> · {item.meta}</span>}
          </p>
          {item.points && item.points.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </BlurFade>
      ))}
    </ol>
  );
}
