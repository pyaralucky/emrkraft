import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";

export function CtaSection({
  title = "Build a smarter healthcare practice.",
  description = "Discover how EMRKraft can transform the way you manage your practice.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-16 text-center sm:px-16 sm:py-24">
            <div className="bg-grid-dark mask-radial absolute inset-0 -z-10" aria-hidden />
            <div className="absolute -top-40 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-royal/40 blur-3xl" aria-hidden />
            <div className="absolute -bottom-48 right-0 -z-10 size-96 rounded-full bg-cyan/20 blur-3xl" aria-hidden />
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">{description}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/request-demo" variant="white" size="lg">
                Schedule a Demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/contact" variant="onDark" size="lg">
                Contact Our Team
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
