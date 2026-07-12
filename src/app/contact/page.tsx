import type { Metadata } from "next";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { PageHero } from "@/components/sections/page-hero";
import { BlurFade } from "@/components/effects/blur-fade";
import { BorderBeam } from "@/components/effects/border-beam";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — email, social links, and a contact form.",
};

const contactLinks = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: Mail },
  { label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`, icon: Phone },
  { label: "GitHub", value: "View profile", href: siteConfig.links.github, icon: FaGithub },
  { label: "LinkedIn", value: "Connect", href: siteConfig.links.linkedin, icon: FaLinkedin },
  { label: "Resume", value: "Download PDF", href: siteConfig.resumeUrl, icon: Download },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk"
        description="Open to research collaborations, PhD conversations, and interesting engineering problems."
      />

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          <BlurFade>
            <ContactForm />
          </BlurFade>

          <div className="space-y-4">
            {contactLinks.map((link, i) => (
              <BlurFade key={link.label} delay={i * 0.05}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="glass-card group relative flex items-center gap-3 rounded-xl p-4 shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <BorderBeam duration={9} delay={i * 1.5} borderWidth={2} />
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-pink-100 text-brand-pink-500">
                    <link.icon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-foreground">{link.label}</span>
                    <span className="block text-xs text-muted-foreground">{link.value}</span>
                  </span>
                </a>
              </BlurFade>
            ))}

            <BlurFade delay={0.3}>
              <div className="glass-card relative flex items-center gap-3 rounded-xl p-4 shadow-sm">
                <BorderBeam duration={9} delay={contactLinks.length * 1.5} borderWidth={2} />
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-pink-100 text-brand-pink-500">
                  <MapPin className="size-4" />
                </span>
                <span>
                  <span className="block text-sm font-medium text-foreground">Location</span>
                  <span className="block text-xs text-muted-foreground">{siteConfig.location}</span>
                </span>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>
    </>
  );
}
