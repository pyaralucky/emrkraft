import { Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card, Container, IconTile, JsonLd, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { breadcrumbLd, faqLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { CtaSection } from "./cta";
import { Faq } from "./faq";
import { PageHero } from "./page-hero";

export type FeaturePageContent = {
  path: string;
  breadcrumb: { name: string; path: string }[];
  eyebrow: string;
  title: string;
  description: string;
  visual: ReactNode;
  highlightsTitle: string;
  highlightsDescription?: string;
  highlights: { icon: LucideIcon; title: string; body: string; planned?: boolean }[];
  deepDives: { eyebrow: string; title: string; body: string; bullets: { text: string; planned?: boolean }[]; visual?: ReactNode }[];
  faqs: { q: string; a: string }[];
  cta?: { title: string; description: string };
};

/** Shared template for product and specialty pages. */
export function FeaturePage({ content }: { content: FeaturePageContent }) {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, ...content.breadcrumb])} />
      <JsonLd data={faqLd(content.faqs)} />
      <PageHero
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        visual={content.visual}
        secondary={{ label: "Explore the Platform", href: "/platform" }}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading title={content.highlightsTitle} description={content.highlightsDescription} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.highlights.map((h, i) => (
              <Reveal key={h.title} delay={(i % 3) * 0.06}>
                <Card className="h-full">
                  <div className="flex items-start justify-between">
                    <IconTile>
                      <h.icon />
                    </IconTile>
                    <StatusBadge status={h.planned ? "planned" : "available"} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{h.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-20 sm:py-24">
        <Container className="space-y-20 sm:space-y-28">
          {content.deepDives.map((d, i) => (
            <div key={d.title} className={cn("grid items-center gap-10 lg:gap-16", d.visual && "lg:grid-cols-2")}>
              <Reveal className={cn(d.visual ? (i % 2 ? "lg:order-2" : "") : "mx-auto max-w-3xl")}>
                <SectionHeading align="left" eyebrow={d.eyebrow} title={d.title} description={d.body} />
                <ul className={cn("mt-7 grid gap-3", !d.visual && "sm:grid-cols-2")}>
                  {d.bullets.map((b) => (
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
              </Reveal>
              {d.visual && <Reveal delay={0.1}>{d.visual}</Reveal>}
            </div>
          ))}
        </Container>
      </section>

      <Faq faqs={content.faqs} />
      <CtaSection {...content.cta} />
    </>
  );
}
