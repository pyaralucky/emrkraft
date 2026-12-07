import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, JsonLd } from "@/components/ui/primitives";
import { CtaSection } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { formatDate, posts } from "@/content/posts";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights — Ideas on EMR, AI and Modern Medical Practice",
  description: "Articles and practical guides from EMRKraft on electronic medical records, AI in healthcare, clinic management and digital health in India.",
  path: "/insights",
});

export default function InsightsPage() {
  const [lead, ...rest] = posts;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }])} />
      <PageHero eyebrow="Resources · Insights" title="Ideas for the modern medical practice." description="Perspectives and practical guides on clinical software, AI and running a better practice." cta={false} className="pb-10 sm:pb-12" />
      <section className="pb-20">
        <Container>
          <Link href={`/insights/${lead.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift lg:grid-cols-2">
            <div className="relative isolate min-h-56 overflow-hidden bg-navy">
              <div className="bg-grid-dark absolute inset-0" aria-hidden />
              <div className="absolute -right-10 -bottom-20 size-80 rounded-full bg-royal/50 blur-3xl" aria-hidden />
              <div className="absolute top-8 left-8 size-40 rounded-full bg-cyan/30 blur-3xl" aria-hidden />
              <p className="absolute bottom-8 left-8 font-display text-sm font-bold tracking-widest text-cyan uppercase">{lead.category}</p>
            </div>
            <div className="p-8 sm:p-12">
              <p className="text-sm text-muted">{formatDate(lead.date)} · {lead.readingTime}</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">{lead.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{lead.description}</p>
              <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                Read article <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </p>
            </div>
          </Link>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {rest.map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="group rounded-card border border-line bg-white p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
                <p className="text-xs font-bold tracking-widest text-royal uppercase">{p.category}</p>
                <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-navy">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
                <p className="mt-5 text-sm text-muted">{formatDate(p.date)} · {p.readingTime}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CtaSection />
    </>
  );
}
