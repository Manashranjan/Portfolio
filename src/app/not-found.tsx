import Link from "next/link";
import { Home, Search } from "lucide-react";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { ShimmerButton } from "@/components/effects/shimmer-button";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-4 text-center">
      <AuroraBackground />
      <p className="text-gradient-brand font-heading text-8xl font-bold tracking-tight sm:text-9xl">404</p>
      <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
        This page hasn&apos;t been published yet.
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist, moved, or is still in review.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <ShimmerButton href="/">
          <Home className="size-4" />
          Back to home
        </ShimmerButton>
        <Button asChild variant="outline" size="lg" className="rounded-full">
          <Link href="/projects">
            <Search className="size-4" />
            Browse projects
          </Link>
        </Button>
      </div>
    </section>
  );
}
