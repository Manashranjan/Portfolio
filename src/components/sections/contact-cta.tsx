import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { BlurFade } from "@/components/effects/blur-fade";
import { Magnetic } from "@/components/effects/magnetic";

export function ContactCta() {
  return (
    <section id="contact" className="overflow-x-clip px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <BlurFade>
        <div className="relative mx-auto max-w-6xl">
          <div aria-hidden className="absolute -inset-8 -z-10 bg-[radial-gradient(closest-side,rgba(168,85,247,0.35),transparent)] motion-safe:animate-pulse" />
          <div className="glass-strong grid gap-10 p-6 sm:p-10 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col items-start justify-center">
              <h2 className="text-gradient-heading pb-1 font-heading text-4xl font-semibold tracking-tighter sm:text-5xl">
                Get in touch
              </h2>
              <p className="mt-4 text-muted-foreground">
                Open to research collaborations and interesting engineering problems.
              </p>
              <div className="mt-8 flex max-w-full flex-wrap gap-3">
                <Magnetic>
                  <Link href="/contact" className="btn-gradient">
                    Contact me
                    <ArrowRight className="size-4" />
                  </Link>
                </Magnetic>
                <CopyEmailButton />
              </div>
            </div>
            <ContactForm bare />
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
