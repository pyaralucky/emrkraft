import Link from "next/link";
import { ArrowRight, Check, Quote, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card, Container, Eyebrow, IconTile, JsonLd, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { HeroBackdrop } from "@/components/sections/page-hero";
import { CapabilityGrid } from "@/components/sections/capability-grid";
import { CtaSection } from "@/components/sections/cta";
import { ProductTour } from "@/components/sections/product-tour";
import { AiAssistantVisual, DermCompareVisual, HeroDashboard } from "@/components/mockups/screens";
import { aiCapabilities } from "@/content/capabilities";
import { pillars, securityPrinciples, segments } from "@/content/shared";
import { dermatologyFeatures, specialties } from "@/content/specialties";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "EMRKraft — AI-Powered EMR & Practice Management Software for Doctors",
  description:
    "One intelligent platform for patient records, clinical workflows, practice management and AI-powered healthcare. Electronic medical records software built for doctors, clinics and hospitals in India.",
  path: "/",
});

const softwareLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Electronic Medical Records",
  operatingSystem: "Web",
  url: site.url,
  description: site.description,
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={softwareLd} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-32 sm:pt-40">
        <HeroBackdrop />
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Link href="/platform/ai-clinical-assistant" className="group inline-flex">
              <Eyebrow>
                <Sparkles className="size-3.5" aria-hidden /> AI-first EMR for modern healthcare
                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Eyebrow>
            </Link>
            <h1 className="mt-7 font-display text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance text-navy sm:text-6xl lg:text-7xl">
              Reimagining the Future of <span className="text-gradient">Medical Practice.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
              One intelligent platform for patient records, clinical workflows, practice management and AI-powered healthcare.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/request-demo" size="lg">
                Request a Demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/platform" variant="outline" size="lg">
                Explore the Platform
              </ButtonLink>
            </div>
          </div>
          <Reveal y={48} className="relative mx-auto mt-16 max-w-6xl sm:mt-20 [perspective:2400px]">
            <div className="absolute inset-x-10 -top-8 bottom-10 -z-10 rounded-[3rem] bg-gradient-to-r from-royal/30 via-cyan/25 to-royal/20 blur-3xl" aria-hidden />
            <HeroDashboard className="lg:[transform:rotateX(4deg)] lg:[transform-origin:top]" />
          </Reveal>
        </Container>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas to-transparent" aria-hidden />
      </section>

      {/* Trust statement */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="One connected ecosystem"
              title="Technology that works the way healthcare works."
              description="From independent practitioners to growing healthcare institutions, EMRKraft brings clinical documentation, patient management and intelligent workflows into one connected ecosystem."
            />
          </Reveal>
        </Container>
      </section>

      {/* Platform capabilities */}
      <section id="platform" className="pb-20 sm:pb-28">
        <Container>
          <SectionHeading
            eyebrow="Platform"
            title="Everything a modern practice runs on."
            description="Eight connected capabilities, one consistent experience. Items marked Planned are on our roadmap."
          />
          <div className="mt-14">
            <CapabilityGrid />
          </div>
        </Container>
      </section>

      {/* AI-first healthcare */}
      <section id="ai" className="relative isolate overflow-hidden bg-navy py-24 sm:py-32">
        <div className="bg-grid-dark mask-radial absolute inset-0 -z-10" aria-hidden />
        <div className="absolute top-0 left-1/4 -z-10 size-[40rem] -translate-y-1/2 rounded-full bg-royal/25 blur-3xl" aria-hidden />
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                align="left"
                dark
                eyebrow="AI-first healthcare"
                title="Meet the intelligence behind your practice."
                description="An assistant built into the record itself — so documentation gets lighter, information gets easier to find, and attention returns to the patient."
              />
              <ul className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {aiCapabilities.map((c) => (
                  <li key={c.text} className="flex gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                      <Check className="size-3" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold text-white">
                        {c.text} {c.planned && <StatusBadge status="planned" />}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">{c.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/platform/ai-clinical-assistant" variant="onDark" size="lg" className="mt-10">
                Explore AI Intelligence <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
            <Reveal delay={0.1}>
              <AiAssistantVisual />
            </Reveal>
          </div>
          <Reveal>
            <figure className="mx-auto mt-20 max-w-3xl border-t border-white/10 pt-14 text-center">
              <Quote className="mx-auto size-7 text-cyan" aria-hidden />
              <blockquote className="mt-5 font-display text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
                AI should support clinical expertise, not replace clinical judgment.
              </blockquote>
              <figcaption className="mt-4 text-sm text-slate-400">The principle behind every AI feature we build</figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* Specialties */}
      <section id="specialties" className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Specialties" title="Solutions shaped around your specialty." description="Generic templates slow specialists down. EMRKraft adapts to the way each specialty documents and treats." />

          <Reveal className="mt-14">
            <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-line bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <Eyebrow>Featured · Dermatology</Eyebrow>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">A dermatology EMR, designed in depth.</h3>
                <p className="mt-3 leading-relaxed text-muted">Visual, longitudinal and template-driven — built for the realities of skin practice.</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {dermatologyFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden /> {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/specialties/dermatology-emr" variant="dark" className="mt-8">
                  Explore Dermatology EMR <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
              <DermCompareVisual />
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((s, i) => (
              <Reveal key={s.name} delay={(i % 4) * 0.05}>
                <Card className="group relative h-full">
                  <IconTile>
                    <s.icon />
                  </IconTile>
                  <h3 className="mt-4 font-display font-bold text-navy">
                    <Link href={s.href} className="after:absolute after:inset-0 after:rounded-card">
                      {s.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.blurb}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Segments */}
      <section id="solutions" className="border-y border-line bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Solutions" title="Designed for every healthcare practice." description="Whether you consult alone or lead a network of hospitals, the platform scales with you." />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {segments.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.08}>
                <div className="group relative flex h-full flex-col rounded-card border border-line bg-canvas p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift">
                  <IconTile className="size-12">
                    <s.icon />
                  </IconTile>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-6 space-y-2.5 text-sm text-ink">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/solutions#${s.id}`} className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-royal after:absolute after:inset-0 after:rounded-card">
                    Learn more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Product experience */}
      <section id="product" className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Product experience" title="Software clinicians actually enjoy using." description="A closer look at the screens your team will use every day." />
          <div className="mt-12">
            <ProductTour />
          </div>
        </Container>
      </section>

      {/* Security */}
      <section id="security" className="relative isolate overflow-hidden bg-navy-deep py-24 sm:py-32">
        <div className="bg-grid-dark mask-radial absolute inset-0 -z-10" aria-hidden />
        <Container>
          <SectionHeading
            dark
            eyebrow="Security and compliance"
            title="Healthcare data deserves uncompromising protection."
            description="Security and privacy are architectural decisions, not features added later. These are the principles EMRKraft is built on."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {securityPrinciples.map((p, i) => (
              <Reveal key={p.title} delay={(i % 4) * 0.05}>
                <div className="h-full rounded-card border border-white/10 bg-white/[0.03] p-6 transition-colors hover:bg-white/[0.06]">
                  <IconTile dark>
                    <p.icon />
                  </IconTile>
                  <h3 className="mt-5 font-display font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.15}>
              <div className="flex h-full flex-col justify-between rounded-card border border-cyan/20 bg-gradient-to-br from-royal/30 to-cyan/10 p-6">
                <p className="text-sm leading-relaxed text-slate-200">
                  Designed with India&apos;s Digital Personal Data Protection (DPDP) Act and ABDM standards in mind. We do not claim certifications we have not independently verified.
                </p>
                <Link href="/security" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                  Our security approach <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why EMRKraft */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Why EMRKraft" title="More than an EMR. An intelligent healthcare ecosystem." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line shadow-soft sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="bg-white">
                <div className="h-full p-8">
                  <p className="font-display text-sm font-bold text-royal">0{i + 1}</p>
                  <IconTile className="mt-5">
                    <p.icon />
                  </IconTile>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
