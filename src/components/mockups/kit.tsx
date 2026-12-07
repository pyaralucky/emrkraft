import {
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  Pill,
  Search,
  Settings,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/layout/logo";

/**
 * Building blocks for the product mockups. Everything here is illustrative UI
 * rendered in HTML/CSS (crisp at any size, no image weight). All patient data
 * shown in mockups is fictional sample data.
 */

export function AppWindow({
  path = "dashboard",
  label,
  children,
  className,
}: {
  path?: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div role="img" aria-label={label} className={cn("overflow-hidden rounded-2xl bg-white text-left shadow-product select-none", className)}>
      <div className="flex h-9 items-center gap-3 border-b border-line bg-slate-50/80 px-3.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="mx-auto flex h-5 w-full max-w-64 items-center justify-center rounded-md bg-white px-3 text-[10px] text-slate-400 ring-1 ring-line">
          app.emrkraft.com/{path}
        </div>
        <span className="w-10" />
      </div>
      {children}
    </div>
  );
}

const sidebar = [
  { id: "dashboard", icon: LayoutDashboard },
  { id: "patients", icon: Users },
  { id: "consult", icon: Stethoscope },
  { id: "rx", icon: Pill },
  { id: "calendar", icon: CalendarDays },
  { id: "analytics", icon: BarChart3 },
  { id: "ai", icon: Sparkles },
] as const;

export type SidebarId = (typeof sidebar)[number]["id"];

export function AppShell({ active, title, children, className }: { active: SidebarId; title: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex bg-slate-50/70">
      <aside className="hidden w-12 shrink-0 flex-col items-center gap-1 border-r border-line bg-white py-3 sm:flex">
        <LogoMark className="mb-2 size-6" />
        {sidebar.map(({ id, icon: Icon }) => (
          <span
            key={id}
            className={cn("flex size-8 items-center justify-center rounded-lg", id === active ? "bg-royal-soft text-royal" : "text-slate-400")}
          >
            <Icon className="size-4" />
          </span>
        ))}
        <span className="mt-auto flex size-8 items-center justify-center text-slate-400">
          <Settings className="size-4" />
        </span>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-11 items-center justify-between gap-3 border-b border-line bg-white px-4">
          <p className="truncate font-display text-[13px] font-bold text-navy">{title}</p>
          <div className="flex items-center gap-2.5">
            <div className="hidden h-7 w-44 items-center gap-2 rounded-lg bg-slate-100 px-2.5 text-[10px] text-slate-400 md:flex">
              <Search className="size-3" /> Search patients, records…
            </div>
            <Avatar name="Dr. Kavya Menon" tone="royal" />
          </div>
        </div>
        <div className={cn("p-3 sm:p-4", className)}>{children}</div>
      </div>
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-line bg-white p-3", className)}>
      {title && (
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold text-navy">{title}</p>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

const tones = {
  royal: "bg-royal-soft text-royal",
  cyan: "bg-cyan-soft text-sky-700",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  rose: "bg-rose-50 text-rose-700",
  slate: "bg-slate-100 text-slate-600",
  violet: "bg-violet-50 text-violet-700",
} as const;
export type Tone = keyof typeof tones;

export function Chip({ tone = "slate", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-semibold whitespace-nowrap", tones[tone], className)}>{children}</span>;
}

export function Avatar({ name, tone = "slate", className }: { name: string; tone?: Tone; className?: string }) {
  const initials = name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  return <span className={cn("inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold", tones[tone], className)}>{initials}</span>;
}

export function Stat({ label, value, delta, tone = "green" }: { label: string; value: string; delta?: string; tone?: Tone }) {
  return (
    <Panel>
      <p className="text-[10px] text-muted">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-2">
        <p className="font-display text-lg leading-none font-bold text-navy">{value}</p>
        {delta && <Chip tone={tone}>{delta}</Chip>}
      </div>
    </Panel>
  );
}

export function AreaChart({ className, points = [18, 26, 22, 34, 30, 42, 38, 50, 46, 58, 54, 66] }: { className?: string; points?: number[] }) {
  const w = 300;
  const h = 90;
  const max = Math.max(...points) * 1.1;
  const xy = points.map((p, i) => [(i / (points.length - 1)) * w, h - (p / max) * h] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("h-24 w-full", className)}>
      <defs>
        <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3157D5" stopOpacity="0.22" />
          <stop offset="1" stopColor="#3157D5" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="#E2E8F0" strokeDasharray="3 4" />
      ))}
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="url(#area-fill)" />
      <path d={line} fill="none" stroke="#3157D5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Bars({ values = [40, 62, 48, 75, 58, 88, 70], labels = ["M", "T", "W", "T", "F", "S", "S"], className }: { values?: number[]; labels?: string[]; className?: string }) {
  return (
    <div className={cn("flex h-24 items-end gap-1.5", className)}>
      {values.map((v, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <div className={cn("w-full rounded-t-md", i === values.length - 2 ? "bg-royal" : "bg-royal/20")} style={{ height: `${v}%` }} />
          <span className="text-[8.5px] text-slate-400">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

export function Line({ w = "100%", className }: { w?: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-slate-100", className)} style={{ width: w }} />;
}

export function FieldMock({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[9.5px] text-muted">{label}</p>
      <div className="mt-1 flex h-7 items-center rounded-lg border border-line bg-white px-2 text-[10.5px] text-ink">{value}</div>
    </div>
  );
}
