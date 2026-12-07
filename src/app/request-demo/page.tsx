import { Check } from "lucide-react";
import { DemoForm } from "@/components/forms/demo-form";
import { Container, Eyebrow, JsonLd } from "@/components/ui/primitives";
import { HeroBackdrop } from "@/components/sections/page-hero";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Request a Demo — See EMRKraft in Action",
  description: "Request a personalised demo of EMRKraft's AI-powered EMR and practice management platform for your clinic or hospital.",
  path: "/request-demo",
});

const expect = [
  "A walkthrough tailored to your specialty and practice size",
  "A candid view of what is live today and what is planned",
  "Answers to your questions on security, data and onboarding",
  "No obligation, and no pressure",
];

export default function RequestDemoPage() {
  return (
    <section className="relative isolate pt-32 pb-24 sm:pt-40">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Request a Demo", path: "/request-demo" }])} />
      <HeroBackdrop />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:pt-6">
            <Eyebrow>Request a Demo</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-balance text-navy sm:text-5xl">See EMRKraft in your own workflow.</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">Tell us a little about your practice and we will arrange a walkthrough with our team.</p>
            <h2 className="mt-10 text-sm font-semibold tracking-wide text-navy uppercase">What to expect</h2>
            <ul className="mt-4 space-y-3.5">
              {expect.map((e) => (
                <li key={e} className="flex items-start gap-3 text-ink">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-royal-soft text-royal">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-lift sm:p-10">
            <DemoForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
