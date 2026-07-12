import type { LucideIcon } from "lucide-react";
import { BorderBeam } from "@/components/effects/border-beam";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="glass-card relative mx-auto flex max-w-md flex-col items-center rounded-2xl p-10 text-center shadow-sm">
      <BorderBeam duration={9} borderWidth={2} />
      <Icon className="size-8 text-brand-pink-500" />
      <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
