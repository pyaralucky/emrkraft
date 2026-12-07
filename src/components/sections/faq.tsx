import { Plus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="py-20 sm:py-24">
      <Container className="max-w-3xl">
        <SectionHeading title="Frequently asked questions" />
        <div className="mt-10 divide-y divide-line rounded-card border border-line bg-white shadow-soft">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
