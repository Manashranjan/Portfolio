import { ArrowRight, Mail } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { BorderBeam } from "@/components/effects/border-beam";
import { ShimmerButton } from "@/components/effects/shimmer-button";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function ContactCta() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <BlurFade>
        <div className="glass-card relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-6 py-16 text-center shadow-sm sm:px-12">
          <BorderBeam duration={12} />
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something worth publishing.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Open to research collaborations, PhD conversations, and interesting engineering
            problems. I read every message.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ShimmerButton href="/contact">
              Get in touch
              <ArrowRight className="size-4" />
            </ShimmerButton>
            <Button asChild variant="outline" size="lg" className="relative overflow-hidden rounded-full">
              <a href={`mailto:${siteConfig.email}`}>
                <Mail className="size-4" />
                {siteConfig.email}
                <BorderBeam duration={6} size={30} borderWidth={2} />
              </a>
            </Button>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
