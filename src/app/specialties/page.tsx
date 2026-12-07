import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, IconTile, JsonLd } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { CtaSection } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { DermCompareVisual } from "@/components/mockups/screens";
import { dermatologyFeatures, specialties } from "@/content/specialties";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Specialty EMR Solutions — Dermatology, General Medicine & More",
  description:
    "Specialty-focused EMR software from EMRKraft: dermatology, general medicine, pediatrics, gynecology, cardiology, orthopedics, psychiatry and configurable templates for other specialties.",
  path: "/specialties",
  keywords: ["Dermatology EMR Software", "EMR Software for Doctors", "specialty EMR software India"],
});

const dedicated = new Set(["/specialties/dermatology-emr", "/specialties/general-practice-emr"]);

export default function SpecialtiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Specialties", path: "/specialties" }])} />
      <PageHero
        eyebrow="Specialty Solutions"
        title="Solutions shaped around your specialty."
        description="Every specialty documents, examines and follows up differently. EMRKraft is built on configurable templates that respect those differences."
        secondary={{ label: "Explore the Platform", href: "/platform" }}
      />
      <section className="pb-10">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 rounded-[2rem] border border-line bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <Eyebrow>Featured · Dermatology</Eyebrow>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">A dermatology EMR, designed in depth.</h2>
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
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((s) => {
              const hasPage = dedicated.has(s.href);
              const id = s.href.split("#")[1];
              return (
                <article key={s.name} id={id} className="relative scroll-mt-24 rounded-card border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <IconTile>
                    <s.icon />
                  </IconTile>
                  <h2 className="mt-5 font-display text-xl font-bold text-navy">{s.name}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{s.blurb}</p>
                  <Link
                    href={hasPage ? s.href : `/request-demo`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-royal after:absolute after:inset-0 after:rounded-card"
                  >
                    {hasPage ? "Learn more" : "Discuss your specialty"} <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">
            Dermatology and general practice have dedicated workflows today. Other specialties are supported through configurable templates, with deeper specialty-specific features planned.
          </p>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
