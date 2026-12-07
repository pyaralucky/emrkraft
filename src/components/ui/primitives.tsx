import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)} {...props} />;
}

export function Eyebrow({ className, dark, children }: { className?: string; dark?: boolean; children: ReactNode }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        dark ? "border-white/10 bg-white/5 text-cyan" : "border-royal/15 bg-royal-soft/70 text-royal",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", dark ? "bg-cyan" : "bg-royal")} aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <Tag
        className={cn(
          "font-display font-bold tracking-tight text-balance",
          Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
          eyebrow && "mt-5",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-5 text-lg leading-relaxed text-pretty", dark ? "text-slate-300" : "text-muted")}>{description}</p>
      )}
    </div>
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
      {...props}
    />
  );
}

export function IconTile({ className, dark, children }: { className?: string; dark?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-xl [&_svg]:size-5",
        dark ? "bg-white/5 text-cyan ring-1 ring-white/10" : "bg-gradient-to-br from-royal-soft to-cyan-soft text-royal ring-1 ring-royal/10",
        className,
      )}
      aria-hidden
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: "available" | "planned" }) {
  if (status === "available") return null;
  return (
    <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
      Planned
    </span>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
