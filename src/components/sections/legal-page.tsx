import type { ReactNode } from "react";
import { Container } from "@/components/ui/primitives";
import { HeroBackdrop } from "./page-hero";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { heading: string; body: ReactNode }[] }) {
  return (
    <section className="relative isolate pt-32 pb-24 sm:pt-40">
      <HeroBackdrop />
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-muted">Last updated: {updated}</p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-xl font-bold text-navy">{s.heading}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-ink/90">{s.body}</div>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
