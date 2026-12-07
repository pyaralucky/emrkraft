import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="bg-grid mask-radial absolute inset-0" />
      <div className="absolute -top-56 left-1/2 size-[52rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-royal/20 via-cyan/15 to-transparent blur-3xl" />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  visual,
  cta = true,
  secondary,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  visual?: ReactNode;
  cta?: boolean;
  secondary?: { label: string; href: string };
  className?: string;
}) {
  return (
    <section className={cn("relative isolate pt-32 pb-16 sm:pt-40 sm:pb-20", className)}>
      <HeroBackdrop />
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-balance text-navy sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{description}</p>
          {cta && (
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/request-demo" size="lg">
                Request a Demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} variant="outline" size="lg">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          )}
        </div>
        {visual && (
          <Reveal className="mx-auto mt-16 max-w-5xl" y={40}>
            {visual}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
