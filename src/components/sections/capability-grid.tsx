import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { Card, IconTile, StatusBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";

export function CapabilityGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {capabilities.map((c, i) => (
        <Reveal key={c.title} delay={(i % 4) * 0.05}>
          <Card className="group relative flex h-full flex-col">
            <div className="flex items-start justify-between">
              <IconTile>
                <c.icon />
              </IconTile>
              <ArrowUpRight className="size-4 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-royal" aria-hidden />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-navy">
              <Link href={c.href} className="after:absolute after:inset-0 after:rounded-card">
                {c.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{c.summary}</p>
            <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm text-ink">
              {c.bullets.map((b) => (
                <li key={b.text} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-royal" aria-hidden />
                  <span>
                    {b.text} {b.planned && <StatusBadge status="planned" />}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
