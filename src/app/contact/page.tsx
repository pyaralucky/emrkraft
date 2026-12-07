import { CalendarCheck, Mail, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { Container, Eyebrow, IconTile, JsonLd } from "@/components/ui/primitives";
import { HeroBackdrop } from "@/components/sections/page-hero";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: "Get in touch with the EMRKraft team for product questions, partnerships or support.",
  path: "/contact",
});

export default function ContactPage() {
  const options = [
    { icon: Mail, title: "Email us", body: site.email, href: `mailto:${site.email}` },
    { icon: Phone, title: "Call us", body: site.phoneDisplay, href: `tel:${site.phone}` },
    { icon: CalendarCheck, title: "Book a product demo", body: "See EMRKraft in a guided walkthrough", href: "/request-demo" },
    { icon: ShieldCheck, title: "Security questions", body: "Read about our security approach", href: "/security" },
  ];
  return (
    <section className="relative isolate pt-32 pb-24 sm:pt-40">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }])} />
      <HeroBackdrop />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Contact Us</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">Let&apos;s talk about your practice.</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">Questions about the product, partnerships or anything else — we would love to hear from you.</p>
            <ul className="mt-10 space-y-4">
              {options.map((o) => (
                <li key={o.title}>
                  <Link href={o.href} className="flex items-center gap-4 rounded-card border border-line bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift">
                    <IconTile>
                      <o.icon />
                    </IconTile>
                    <span>
                      <span className="block font-semibold text-navy">{o.title}</span>
                      <span className="block text-sm text-muted">{o.body}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <address className="mt-8 text-sm leading-relaxed text-muted not-italic">
              <span className="font-semibold text-ink">{site.legalName}</span>
              <br />
              <span className="font-medium text-ink">Registered office</span>
              {site.address.lines.map((line) => (
                <span key={line}>
                  <br />
                  {line}
                </span>
              ))}
            </address>
          </div>
          <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-lift sm:p-10">
            <h2 className="font-display text-xl font-bold text-navy">Send us a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
