import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, IconTile, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { CtaSection } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { pillars, segments } from "@/content/shared";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Solutions for Doctors, Clinics & Hospitals",
  description:
    "EMRKraft solutions for independent practitioners, clinics and specialty centres, and hospitals and healthcare networks — one platform that scales with your practice.",
  path: "/solutions",
  keywords: ["Clinic Management Software", "Hospital Management Software", "EMR Software for Doctors", "Medical Practice Management Software"],
});

const detail: Record<string, { lead: string; link: { label: string; href: string } }> = {
  practitioners: {
    lead: "When you are the doctor, the manager and the IT department, software has to stay out of the way. EMRKraft keeps consultations quick and follow-ups automatic.",
    link: { label: "General Practice EMR", href: "/specialties/general-practice-emr" },
  },
  clinics: {
    lead: "Bring doctors, nursing and reception onto one shared system, with the right access for each role and templates tuned to your specialty.",
    link: { label: "Practice Management", href: "/platform/practice-management" },
  },
  hospitals: {
    lead: "Standardise documentation and workflows across departments and locations, with central administration and organization-wide visibility.",
    link: { label: "Multi-clinic Management", href: "/platform/multi-clinic-management" },
  },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }])} />
      <PageHero
        eyebrow="Solutions"
        title="Designed for every healthcare practice."
        description="From a single consulting room to a network of hospitals, EMRKraft adapts to the size and shape of your organization."
        secondary={{ label: "Explore the Platform", href: "/platform" }}
      />
      <section className="pb-20 sm:pb-24">
        <Container className="space-y-6">
          {segments.map((s) => (
            <Reveal key={s.id}>
              <article id={s.id} className="grid scroll-mt-24 gap-8 rounded-[2rem] border border-line bg-white p-8 shadow-soft sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
                <div>
                  <IconTile className="size-12">
                    <s.icon />
                  </IconTile>
                  <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">{s.title}</h2>
                  <p className="mt-3 text-lg text-ink">{s.body}</p>
                  <p className="mt-3 leading-relaxed text-muted">{detail[s.id].lead}</p>
                  <ButtonLink href={detail[s.id].link.href} variant="outline" className="mt-7">
                    {detail[s.id].link.label} <ArrowRight className="size-4" aria-hidden />
                  </ButtonLink>
                </div>
                <ul className="grid content-center gap-4 rounded-card bg-canvas p-7">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 font-medium text-ink">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-royal-soft text-royal">
                        <Check className="size-3" aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>
      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Why EMRKraft" title="More than an EMR. An intelligent healthcare ecosystem." />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.title}>
                <IconTile>
                  <p.icon />
                </IconTile>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
