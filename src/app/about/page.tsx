import { Container, IconTile, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { CtaSection } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { pillars } from "@/content/shared";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About Us — Crafting Intelligent Healthcare Infrastructure",
  description:
    "EMRKraft is a healthcare technology company building AI-first electronic medical records and practice management software, starting in India.",
  path: "/about",
});

const beliefs = [
  { title: "Clinicians first", body: "Software should give time back to clinicians. If a feature adds clicks without adding value to care, it does not belong." },
  { title: "Honest by default", body: "We tell you what the product does today and what is still on the roadmap. No inflated claims, no invented numbers." },
  { title: "Privacy is non-negotiable", body: "Health data is among the most personal information there is. We treat protecting it as a core responsibility." },
  { title: "AI with humility", body: "AI should support clinical expertise, not replace clinical judgment. The clinician always has the final word." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <PageHero
        eyebrow="About EMRKraft"
        title="Intelligence behind better healthcare."
        description="We are building the next generation of intelligent healthcare infrastructure — for doctors, clinics, hospitals and the patients who rely on them."
        cta={false}
      />
      <section className="pb-20 sm:pb-24">
        <Container className="max-w-3xl">
          <Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-ink">
              <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">EMR + Kraft.</h2>
              <p>
                The name says what we care about. <strong>EMR</strong> is the medical record at the centre of every clinical decision. <strong>Kraft</strong> stands for craftsmanship — the engineering precision and attention to detail that clinical software deserves, and too rarely receives.
              </p>
              <p className="text-muted">
                Too much healthcare software has been built around billing counters and databases instead of the consultation. Doctors are left typing into forms designed by people who never sat in an OPD. We believe the record should work the way healthcare works: quickly, clearly and in service of the patient in front of you.
              </p>
              <p className="text-muted">
                EMRKraft brings clinical documentation, practice management and AI assistance into one connected platform. We are starting in India — with dermatology as the first specialty we are designing for in depth — and building for healthcare systems everywhere.
              </p>
              <p className="border-t border-line pt-6 text-base text-muted">
                EMRKraft is a product of <strong className="text-ink">{site.legalName}</strong>, a company registered in India.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="What we believe" title="Principles that guide what we build." />
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {beliefs.map((b, i) => (
              <Reveal key={b.title} delay={(i % 2) * 0.08}>
                <p className="font-display text-sm font-bold text-royal">0{i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-navy">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="How we build" title="More than an EMR. An intelligent healthcare ecosystem." />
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
