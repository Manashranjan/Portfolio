import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { BlurFade } from "@/components/effects/blur-fade";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function ContactCta() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <BlurFade>
        <div className="surface mx-auto max-w-6xl px-6 py-16 text-center sm:px-12">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Get in touch</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Open to research collaborations and interesting engineering problems.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 rounded-full bg-foreground px-6 text-background hover:bg-foreground/85">
              <Link href="/contact">
                Contact me
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11 rounded-full px-6">
              <a href={`mailto:${siteConfig.email}`}>
                <Mail className="size-4" />
                {siteConfig.email}
              </a>
            </Button>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
