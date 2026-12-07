import { Info } from "lucide-react";
import { Card, Container, IconTile, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { CtaSection } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { securityPrinciples } from "@/content/shared";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Security and Privacy — Protecting Healthcare Data",
  description:
    "How EMRKraft approaches healthcare data security and privacy: encryption, role-based access, audit logs, secure authentication, backups and privacy controls, designed with India's DPDP Act and ABDM standards in mind.",
  path: "/security",
  keywords: ["EMR data security", "healthcare data privacy India", "DPDP Act healthcare software", "ABDM"],
});

const regulatory = [
  {
    title: "Digital Personal Data Protection (DPDP) Act, 2023",
    body: "Health information is sensitive personal data. EMRKraft is being designed around the Act's core principles — consent, purpose limitation, data minimisation, security safeguards and the rights of individuals — and we are working to align our practices with its applicable requirements as the rules take effect.",
  },
  {
    title: "Ayushman Bharat Digital Mission (ABDM)",
    body: "Our architecture is designed to be ABDM-ready, so that integration with India's digital health ecosystem can follow. ABDM integration is planned; EMRKraft is not currently an ABDM-certified integrator.",
  },
  {
    title: "Interoperability standards",
    body: "We are designing our data model with FHIR-compatible exchange in mind so that records can be shared securely with other systems in future. FHIR-based exchange is on our roadmap.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Security and Privacy", path: "/security" }])} />
      <PageHero
        eyebrow="Security and Privacy"
        title="Healthcare data deserves uncompromising protection."
        description="Patients trust clinicians with their most personal information. Clinicians, in turn, must be able to trust their software. These are the principles EMRKraft is built on."
        cta={false}
      />
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {securityPrinciples.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06}>
                <Card className="h-full">
                  <IconTile>
                    <p.icon />
                  </IconTile>
                  <h2 className="mt-5 font-display text-lg font-bold text-navy">{p.title}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container className="max-w-4xl">
          <SectionHeading align="left" eyebrow="Regulatory alignment" title="Built with Indian healthcare data requirements in mind." />
          <div className="mt-10 space-y-8">
            {regulatory.map((r) => (
              <div key={r.title} className="border-l-2 border-royal/30 pl-6">
                <h3 className="font-display text-lg font-bold text-navy">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex gap-4 rounded-card border border-amber-200 bg-amber-50 p-6">
            <Info className="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden />
            <div className="text-sm leading-relaxed text-amber-900">
              <p className="font-semibold">A note on certifications</p>
              <p className="mt-1">
                This page describes our design principles and intentions. EMRKraft does not currently claim any third-party security certification or formal regulatory compliance attestation. When independent audits or certifications are completed, we will publish them here. For detailed questions, write to{" "}
                <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
      <CtaSection title="Have security questions?" description="Our team is happy to walk your organization through our architecture and practices." />
    </>
  );
}
