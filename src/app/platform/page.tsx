import { Check } from "lucide-react";
import { Container, JsonLd, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { CapabilityGrid } from "@/components/sections/capability-grid";
import { CtaSection } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { ProductTour } from "@/components/sections/product-tour";
import { AnalyticsScreen, HeroDashboard } from "@/components/mockups/screens";
import { capabilities } from "@/content/capabilities";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Platform Overview — EMR, Practice Management & AI in One Platform",
  description:
    "Explore the EMRKraft platform: electronic medical records, smart prescriptions, practice management, AI clinical assistant, analytics, patient engagement, multi-clinic management and interoperability.",
  path: "/platform",
});

const anchors = [
  { id: "analytics", index: 4, eyebrow: "Analytics and Insights", title: "Decisions backed by your own data.", body: "Turn day-to-day activity into a clear view of clinical and business performance." },
  { id: "engagement", index: 5, eyebrow: "Patient Engagement", title: "Care that continues between visits.", body: "Keep patients informed, prepared and returning on schedule." },
  { id: "interoperability", index: 7, eyebrow: "Interoperability", title: "Built to connect, not to lock in.", body: "An API-first architecture designed so that health data can move securely, with standards such as ABDM and FHIR on our roadmap." },
];

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Platform", path: "/platform" }])} />
      <PageHero
        eyebrow="Platform Overview"
        title="One platform. Every part of your practice."
        description="Clinical records, prescriptions, scheduling, billing, analytics and AI assistance — designed together, so they work together."
        visual={<HeroDashboard />}
        secondary={{ label: "Talk to Our Team", href: "/contact" }}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Capabilities" title="Eight capabilities. One consistent experience." description="Items marked Planned are on our roadmap and not yet generally available." />
          <div className="mt-14">
            <CapabilityGrid />
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container className="space-y-20">
          {anchors.map((a, i) => (
            <div key={a.id} id={a.id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <SectionHeading align="left" eyebrow={a.eyebrow} title={a.title} description={a.body} />
              </Reveal>
              <Reveal delay={0.1}>
                {a.id === "analytics" ? (
                  <AnalyticsScreen />
                ) : (
                  <ul className="grid gap-3 rounded-card border border-line bg-canvas p-8">
                    {capabilities[a.index].bullets.map((b) => (
                      <li key={b.text} className="flex items-start gap-3 text-ink">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-royal-soft text-royal">
                          <Check className="size-3" aria-hidden />
                        </span>
                        <span>
                          {b.text} {b.planned && <StatusBadge status="planned" />}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Product experience" title="See it screen by screen." />
          <div className="mt-12">
            <ProductTour />
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
