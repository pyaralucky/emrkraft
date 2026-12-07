import {
  ArrowUpRight,
  Camera,
  Check,
  Clock,
  FileText,
  Mic,
  Pill,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AppShell, AppWindow, AreaChart, Avatar, Bars, Chip, FieldMock, Line, Panel, Stat, type Tone } from "./kit";

/* All names, IDs and clinical details below are fictional sample data. */

const queue: { time: string; name: string; reason: string; status: string; tone: Tone }[] = [
  { time: "09:30", name: "Ananya Rao", reason: "Follow-up · Acne", status: "In consult", tone: "royal" },
  { time: "09:50", name: "Rohan Mehta", reason: "New · Fever", status: "Waiting", tone: "amber" },
  { time: "10:10", name: "Meera Iyer", reason: "Review · Reports", status: "Checked in", tone: "cyan" },
  { time: "10:30", name: "Arjun Nair", reason: "Follow-up · BP", status: "Confirmed", tone: "slate" },
  { time: "10:50", name: "Sana Qureshi", reason: "New · Skin rash", status: "Confirmed", tone: "slate" },
];

function PatientHeader({ compact }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar name="Ananya Rao" tone="violet" className="size-10 text-xs" />
      <div className="min-w-0">
        <p className="truncate text-[13px] font-bold text-navy">Ananya Rao</p>
        <p className="text-[10px] text-muted">34 y · Female · EK-10482</p>
      </div>
      {!compact && (
        <div className="ml-auto hidden gap-1.5 sm:flex">
          <Chip tone="rose">Allergy: Penicillin</Chip>
          <Chip tone="slate">O+</Chip>
        </div>
      )}
    </div>
  );
}

function RxRow({ drug, dose, days }: { drug: string; dose: string; days: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-royal-soft text-royal">
        <Pill className="size-3" />
      </span>
      <p className="min-w-0 flex-1 truncate text-[10.5px] font-semibold text-navy">{drug}</p>
      <span className="hidden font-mono text-[10px] text-ink sm:block">{dose}</span>
      <Chip>{days}</Chip>
    </div>
  );
}

function AiBubble({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={cn("rounded-xl rounded-tl-sm p-2.5 text-[10.5px] leading-relaxed", dark ? "bg-white/5 text-slate-200 ring-1 ring-white/10" : "bg-gradient-to-br from-royal-soft to-cyan-soft/60 text-ink")}>
      {children}
    </div>
  );
}

function TimelineList({ limit = 4 }: { limit?: number }) {
  const items = [
    { date: "12 Nov 2026", title: "Consultation · Dermatology", note: "Acne vulgaris, improving. Continue topical regimen.", tone: "royal" as Tone, icon: FileText },
    { date: "12 Nov 2026", title: "Prescription issued", note: "3 medicines · shared digitally", tone: "cyan" as Tone, icon: Pill },
    { date: "15 Oct 2026", title: "Clinical photos added", note: "4 images · face, left profile", tone: "violet" as Tone, icon: Camera },
    { date: "15 Oct 2026", title: "Consultation · Dermatology", note: "Initial visit. Moderate inflammatory acne.", tone: "royal" as Tone, icon: FileText },
    { date: "02 Aug 2026", title: "Lab report uploaded", note: "CBC, LFT — within normal limits", tone: "green" as Tone, icon: FileText },
  ].slice(0, limit);
  return (
    <ol className="relative space-y-3 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-line">
      {items.map((it, i) => (
        <li key={i} className="relative flex gap-2.5">
          <Chip tone={it.tone} className="z-10 size-[23px] justify-center !p-0 ring-2 ring-white">
            <it.icon className="size-3" />
          </Chip>
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold text-navy">{it.title}</p>
            <p className="truncate text-[10px] text-muted">{it.note}</p>
            <p className="text-[9px] text-slate-400">{it.date}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function QueueList({ limit = 5 }: { limit?: number }) {
  return (
    <ul className="space-y-1.5">
      {queue.slice(0, limit).map((q) => (
        <li key={q.name} className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 odd:bg-slate-50">
          <span className="w-8 font-mono text-[9.5px] text-muted">{q.time}</span>
          <Avatar name={q.name} tone={q.tone} className="size-6 text-[9px]" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10.5px] font-semibold text-navy">{q.name}</p>
            <p className="truncate text-[9.5px] text-muted">{q.reason}</p>
          </div>
          <Chip tone={q.tone}>{q.status}</Chip>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Hero: composite consultation workspace ---------------- */
export function HeroDashboard({ className }: { className?: string }) {
  return (
    <AppWindow
      path="patients/EK-10482"
      label="EMRKraft consultation workspace showing a patient profile, clinical notes, prescription builder, appointments, analytics and the AI clinical assistant (sample data)"
      className={className}
    >
      <AppShell active="consult" title="Consultation · Ananya Rao">
        <div className="grid gap-3 lg:grid-cols-[1fr_1.45fr_1fr]">
          <div className="hidden space-y-3 lg:block">
            <Panel>
              <PatientHeader compact />
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Chip tone="rose">Allergy: Penicillin</Chip>
                <Chip>O+</Chip>
                <Chip tone="green">3 visits</Chip>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
                {[["BP", "118/76"], ["Pulse", "72"], ["Wt", "58 kg"]].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[9px] text-muted">{k}</p>
                    <p className="text-[11px] font-bold text-navy">{v}</p>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="Medical history">
              <TimelineList limit={3} />
            </Panel>
          </div>

          <div className="space-y-3">
            <Panel className="lg:hidden">
              <PatientHeader />
            </Panel>
            <Panel
              title="Clinical notes"
              action={
                <Chip tone="cyan">
                  <Mic className="size-2.5" /> Voice
                </Chip>
              }
            >
              <div className="space-y-2 text-[10.5px] leading-relaxed text-ink">
                <p><span className="font-semibold text-navy">Complaints:</span> Facial acne for 4 months, improving on current regimen.</p>
                <p><span className="font-semibold text-navy">Examination:</span> Few comedones over forehead; reduced inflammatory papules on cheeks.</p>
                <p><span className="font-semibold text-navy">Diagnosis:</span> Acne vulgaris — Grade II <Chip tone="royal" className="ml-1">L70.0</Chip></p>
              </div>
            </Panel>
            <Panel
              title="Prescription"
              action={
                <span className="flex items-center gap-1 text-[10px] font-semibold text-royal">
                  <Plus className="size-3" /> Add medicine
                </span>
              }
            >
              <div className="space-y-1.5">
                <RxRow drug="Adapalene 0.1% gel" dose="0-0-1 · local" days="6 wks" />
                <RxRow drug="Clindamycin 1% gel" dose="1-0-0 · local" days="6 wks" />
                <RxRow drug="Sunscreen SPF 50" dose="1-1-0 · local" days="Daily" />
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <p className="text-[9.5px] text-muted">Follow-up in 6 weeks</p>
                <span className="rounded-full bg-royal px-3 py-1 text-[10px] font-semibold text-white">Sign &amp; share</span>
              </div>
            </Panel>
          </div>

          <div className="hidden space-y-3 md:grid md:grid-cols-2 md:gap-3 md:space-y-0 lg:block lg:space-y-3">
            <Panel
              className="border-royal/20 bg-gradient-to-b from-white to-royal-soft/40"
              title="AI clinical assistant"
              action={<Sparkles className="size-3.5 text-royal" />}
            >
              <AiBubble>
                <p className="font-semibold text-navy">Summary of last 2 visits</p>
                <p className="mt-1">Moderate inflammatory acne first seen 15 Oct. Lesion count reduced on topical therapy; no adverse effects recorded.</p>
              </AiBubble>
              <div className="mt-2 flex items-center justify-between">
                <Chip tone="amber">Draft · review before saving</Chip>
                <span className="text-[10px] font-semibold text-royal">Insert</span>
              </div>
              <div className="mt-2.5 flex h-7 items-center justify-between rounded-lg border border-line bg-white px-2 text-[10px] text-slate-400">
                Ask about this patient… <Send className="size-3 text-royal" />
              </div>
            </Panel>
            <Panel title="Today" action={<Chip tone="green">18 booked</Chip>}>
              <QueueList limit={3} />
            </Panel>
            <Panel title="Consultations this week" className="md:col-span-2">
              <Bars className="h-16" />
            </Panel>
          </div>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- Doctor dashboard ---------------- */
export function DoctorDashboardScreen({ className }: { className?: string }) {
  return (
    <AppWindow path="dashboard" label="Doctor dashboard with today's appointments, queue and practice summary (sample data)" className={className}>
      <AppShell active="dashboard" title="Good morning, Dr. Menon">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat label="Appointments today" value="18" delta="6 done" tone="royal" />
          <Stat label="Waiting now" value="3" delta="~12 min" tone="amber" />
          <Stat label="Follow-ups due" value="7" delta="This week" tone="cyan" />
          <Stat label="Pending notes" value="2" delta="Drafts" tone="slate" />
        </div>
        <div className="mt-3 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
          <Panel title="Today's queue" action={<Chip tone="green">Live</Chip>}>
            <QueueList />
          </Panel>
          <div className="space-y-3">
            <Panel title="Consultations this week">
              <Bars />
            </Panel>
            <Panel title="Reminders">
              <ul className="space-y-2 text-[10.5px] text-ink">
                {["Review lab report — Meera Iyer", "Sign 2 draft prescriptions", "Follow-up call — Kabir Shah"].map((t, i) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className={cn("flex size-3.5 items-center justify-center rounded border", i === 0 ? "border-royal bg-royal text-white" : "border-slate-300")}>
                      {i === 0 && <Check className="size-2.5" />}
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- Patient registration ---------------- */
export function RegistrationScreen({ className }: { className?: string }) {
  return (
    <AppWindow path="patients/new" label="Patient registration form with demographics, contact and medical background (sample data)" className={className}>
      <AppShell active="patients" title="Register new patient">
        <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr]">
          <Panel title="Patient details">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <FieldMock label="Full name" value="Rohan Mehta" className="col-span-2 sm:col-span-1" />
              <FieldMock label="Date of birth" value="14 / 03 / 1988" />
              <FieldMock label="Gender" value="Male" />
              <FieldMock label="Mobile" value="+91 90000 00000" />
              <FieldMock label="Email" value="rohan@example.com" />
              <FieldMock label="Blood group" value="B+" />
              <FieldMock label="Address" value="Indiranagar, Bengaluru" className="col-span-2 sm:col-span-3" />
            </div>
            <p className="mt-3 mb-2 text-[11px] font-semibold text-navy">Medical background</p>
            <div className="flex flex-wrap gap-1.5">
              <Chip tone="royal">Hypertension</Chip>
              <Chip>Diabetes</Chip>
              <Chip>Asthma</Chip>
              <Chip tone="rose">Allergy: Sulfa drugs</Chip>
              <Chip><Plus className="size-2.5" /> Add</Chip>
            </div>
            <div className="mt-3.5 flex justify-end gap-2">
              <span className="rounded-full border border-line px-3 py-1 text-[10px] font-semibold text-ink">Save draft</span>
              <span className="rounded-full bg-royal px-3 py-1 text-[10px] font-semibold text-white">Register &amp; book visit</span>
            </div>
          </Panel>
          <div className="space-y-3">
            <Panel title="Patient ID">
              <p className="font-mono text-base font-bold text-navy">EK-10497</p>
              <p className="mt-1 text-[10px] text-muted">Generated automatically. Duplicate check passed.</p>
            </Panel>
            <Panel title="Consent & communication">
              <ul className="space-y-2 text-[10.5px] text-ink">
                {["Consent for digital records", "Appointment reminders", "Share prescriptions digitally"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="flex size-3.5 items-center justify-center rounded bg-royal text-white"><Check className="size-2.5" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- Patient timeline ---------------- */
export function TimelineScreen({ className }: { className?: string }) {
  return (
    <AppWindow path="patients/EK-10482/timeline" label="Patient timeline with visits, prescriptions, photos and lab reports in chronological order (sample data)" className={className}>
      <AppShell active="patients" title="Patient record">
        <Panel>
          <PatientHeader />
        </Panel>
        <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
          <Panel title="Timeline" action={<div className="flex gap-1"><Chip tone="royal">All</Chip><Chip>Visits</Chip><Chip>Rx</Chip><Chip>Reports</Chip></div>}>
            <TimelineList limit={5} />
          </Panel>
          <div className="space-y-3">
            <Panel title="Active problems">
              <div className="flex flex-wrap gap-1.5">
                <Chip tone="royal">Acne vulgaris</Chip>
                <Chip tone="slate">Seasonal rhinitis</Chip>
              </div>
            </Panel>
            <Panel title="Current medication">
              <div className="space-y-1.5">
                <RxRow drug="Adapalene 0.1% gel" dose="0-0-1" days="6 wks" />
                <RxRow drug="Clindamycin 1% gel" dose="1-0-0" days="6 wks" />
              </div>
            </Panel>
            <Panel title="Next visit">
              <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-navy"><Clock className="size-3 text-royal" /> 24 Dec 2026 · 10:30 AM</p>
            </Panel>
          </div>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- Consultation ---------------- */
export function ConsultationScreen({ className }: { className?: string }) {
  return (
    <AppWindow path="consult/EK-10482" label="Consultation interface with structured clinical notes and vitals (sample data)" className={className}>
      <AppShell active="consult" title="Consultation">
        <Panel>
          <PatientHeader />
        </Panel>
        <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
          <Panel title="Clinical note" action={<Chip tone="cyan"><Mic className="size-2.5" /> Dictate</Chip>}>
            <div className="space-y-2.5">
              {[
                ["Chief complaints", "Facial acne for 4 months, improving on current regimen."],
                ["Examination", "Few comedones over forehead; reduced inflammatory papules on both cheeks. No scarring."],
                ["Diagnosis", "Acne vulgaris — Grade II (L70.0)"],
                ["Plan", "Continue topical therapy. Photoprotection advised. Review in 6 weeks."],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-line p-2.5">
                  <p className="text-[9.5px] font-semibold tracking-wide text-muted uppercase">{k}</p>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-ink">{v}</p>
                </div>
              ))}
            </div>
          </Panel>
          <div className="space-y-3">
            <Panel title="Vitals">
              <div className="grid grid-cols-2 gap-2">
                {[["BP", "118/76 mmHg"], ["Pulse", "72 bpm"], ["Temp", "98.4 °F"], ["Weight", "58 kg"]].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-slate-50 p-2">
                    <p className="text-[9px] text-muted">{k}</p>
                    <p className="text-[11px] font-bold text-navy">{v}</p>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="Templates">
              <div className="flex flex-wrap gap-1.5">
                <Chip tone="royal">Acne follow-up</Chip>
                <Chip>Eczema</Chip>
                <Chip>Psoriasis</Chip>
                <Chip>General</Chip>
              </div>
            </Panel>
            <Panel title="Attachments">
              <div className="grid grid-cols-3 gap-1.5">
                {["from-rose-100 to-orange-100", "from-orange-100 to-amber-100", "from-slate-100 to-slate-200"].map((g, i) => (
                  <div key={g} className={cn("flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br text-slate-400", g)}>
                    {i === 2 ? <Plus className="size-3.5" /> : <Camera className="size-3.5" />}
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- Prescription builder ---------------- */
export function PrescriptionScreen({ className }: { className?: string }) {
  return (
    <AppWindow path="rx/new" label="Prescription builder with medicine search, dosage templates and a printable preview (sample data)" className={className}>
      <AppShell active="rx" title="Prescription builder">
        <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-3">
            <Panel>
              <div className="flex h-8 items-center gap-2 rounded-lg border border-royal/40 bg-white px-2.5 text-[10.5px] text-ink ring-4 ring-royal/10">
                <Pill className="size-3.5 text-royal" /> Adap<span className="-ml-2 h-3.5 w-px animate-pulse bg-royal" />
              </div>
              <div className="mt-1.5 rounded-lg border border-line p-1 shadow-soft">
                {["Adapalene 0.1% gel", "Adapalene 0.1% + Benzoyl peroxide 2.5% gel"].map((d, i) => (
                  <p key={d} className={cn("truncate rounded-md px-2 py-1.5 text-[10.5px]", i === 0 ? "bg-royal-soft font-semibold text-royal" : "text-ink")}>{d}</p>
                ))}
              </div>
            </Panel>
            <Panel title="Medicines" action={<Chip tone="royal">Template: Acne follow-up</Chip>}>
              <div className="space-y-1.5">
                <RxRow drug="Adapalene 0.1% gel" dose="0-0-1 · local" days="6 wks" />
                <RxRow drug="Clindamycin 1% gel" dose="1-0-0 · local" days="6 wks" />
                <RxRow drug="Sunscreen SPF 50" dose="1-1-0 · local" days="Daily" />
              </div>
            </Panel>
            <Panel title="Dosage">
              <div className="flex flex-wrap gap-1.5">
                {["1-0-0", "0-0-1", "1-0-1", "1-1-1", "SOS"].map((d, i) => (
                  <span key={d} className={cn("rounded-lg border px-2.5 py-1 font-mono text-[10px]", i === 1 ? "border-royal bg-royal-soft font-semibold text-royal" : "border-line text-ink")}>{d}</span>
                ))}
              </div>
            </Panel>
          </div>
          <Panel title="Preview" className="bg-slate-50">
            <div className="rounded-lg bg-white p-3 shadow-soft ring-1 ring-line">
              <div className="flex items-start justify-between border-b border-line pb-2">
                <div>
                  <p className="text-[11px] font-bold text-navy">Dr. Kavya Menon</p>
                  <p className="text-[9px] text-muted">MD Dermatology · Sample Skin Clinic</p>
                </div>
                <p className="font-display text-base font-bold text-royal">℞</p>
              </div>
              <p className="mt-2 text-[9.5px] text-muted">Ananya Rao · 34 F · 12 Nov 2026</p>
              <ol className="mt-2 space-y-1.5 text-[10px] text-ink">
                <li>1. Adapalene 0.1% gel — at night</li>
                <li>2. Clindamycin 1% gel — morning</li>
                <li>3. Sunscreen SPF 50 — daily</li>
              </ol>
              <div className="mt-3 space-y-1.5"><Line w="80%" /><Line w="55%" /></div>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 text-center text-[10px] font-semibold">
              <span className="rounded-full border border-line bg-white py-1 text-ink">Print</span>
              <span className="rounded-full bg-royal py-1 text-white">Share digitally</span>
            </div>
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- Appointments ---------------- */
export function AppointmentsScreen({ className }: { className?: string }) {
  const days = ["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11"];
  const slots: Record<string, { top: number; h: number; name: string; tone: Tone }[]> = {
    "Mon 7": [{ top: 4, h: 22, name: "Ananya R.", tone: "royal" }, { top: 52, h: 18, name: "Kabir S.", tone: "cyan" }],
    "Tue 8": [{ top: 18, h: 26, name: "Rohan M.", tone: "violet" }, { top: 66, h: 18, name: "Meera I.", tone: "green" }],
    "Wed 9": [{ top: 4, h: 18, name: "Arjun N.", tone: "amber" }, { top: 34, h: 30, name: "Procedure", tone: "royal" }],
    "Thu 10": [{ top: 26, h: 18, name: "Sana Q.", tone: "cyan" }, { top: 58, h: 24, name: "Ananya R.", tone: "royal" }],
    "Fri 11": [{ top: 8, h: 24, name: "Meera I.", tone: "green" }, { top: 46, h: 18, name: "Rohan M.", tone: "violet" }],
  };
  return (
    <AppWindow path="calendar" label="Appointment calendar with a weekly schedule and live queue (sample data)" className={className}>
      <AppShell active="calendar" title="Appointments">
        <div className="grid gap-3 lg:grid-cols-[1.7fr_1fr]">
          <Panel title="Week of 7 December" action={<div className="flex gap-1"><Chip>Day</Chip><Chip tone="royal">Week</Chip><Chip>Month</Chip></div>}>
            <div className="grid grid-cols-5 gap-1.5">
              {days.map((d) => (
                <div key={d}>
                  <p className="mb-1.5 text-center text-[9.5px] font-semibold text-muted">{d}</p>
                  <div className="relative h-44 rounded-lg bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_21px,#E2E8F0_21px,#E2E8F0_22px)] bg-slate-50/60">
                    {slots[d].map((s) => (
                      <div
                        key={s.top}
                        className={cn("absolute inset-x-0.5 overflow-hidden rounded-md border-l-2 px-1.5 py-1 text-[9px] font-semibold", {
                          "border-royal bg-royal-soft text-royal": s.tone === "royal",
                          "border-sky-500 bg-cyan-soft text-sky-700": s.tone === "cyan",
                          "border-violet-500 bg-violet-50 text-violet-700": s.tone === "violet",
                          "border-emerald-500 bg-emerald-50 text-emerald-700": s.tone === "green",
                          "border-amber-500 bg-amber-50 text-amber-700": s.tone === "amber",
                        })}
                        style={{ top: `${s.top}%`, height: `${s.h}%` }}
                      >
                        {s.name}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
          <div className="space-y-3">
            <Panel title="Queue" action={<Chip tone="green">Live</Chip>}>
              <QueueList limit={4} />
            </Panel>
            <Panel title="Reminders sent today">
              <p className="font-display text-lg font-bold text-navy">14</p>
              <p className="text-[10px] text-muted">Automatic appointment reminders</p>
            </Panel>
          </div>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- Analytics ---------------- */
export function AnalyticsScreen({ className }: { className?: string }) {
  return (
    <AppWindow path="analytics" label="Analytics dashboard with consultations, revenue and patient mix (sample data)" className={className}>
      <AppShell active="analytics" title="Practice analytics">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat label="Consultations" value="412" delta="This month" tone="royal" />
          <Stat label="New patients" value="96" delta="This month" tone="cyan" />
          <Stat label="Collections" value="₹3.8L" delta="Sample" tone="slate" />
          <Stat label="Follow-up rate" value="64%" delta="Sample" tone="slate" />
        </div>
        <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
          <Panel title="Consultations over time" action={<Chip>Last 12 weeks</Chip>}>
            <AreaChart className="h-32" />
          </Panel>
          <Panel title="Visits by type">
            <div className="space-y-2.5">
              {[["New consultations", 46, "bg-royal"], ["Follow-ups", 38, "bg-cyan"], ["Procedures", 16, "bg-violet-400"]].map(([k, v, c]) => (
                <div key={k as string}>
                  <div className="flex justify-between text-[10px]"><span className="text-ink">{k}</span><span className="font-semibold text-navy">{v}%</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className={cn("h-full rounded-full", c as string)} style={{ width: `${v}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-line pt-2.5">
              <p className="text-[10px] font-semibold text-navy">By weekday</p>
              <Bars className="mt-1 h-14" />
            </div>
          </Panel>
        </div>
      </AppShell>
    </AppWindow>
  );
}

/* ---------------- AI assistant (dark) ---------------- */
export function AiAssistantVisual({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="AI clinical assistant summarising a patient's history and drafting a clinical note for the doctor to review (sample data)"
      className={cn("relative select-none", className)}
    >
      <div className="absolute -inset-10 rounded-full bg-royal/30 blur-3xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-soft/80 text-left shadow-2xl backdrop-blur">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <p className="flex items-center gap-2 text-xs font-semibold text-white">
            <span className="flex size-6 items-center justify-center rounded-lg bg-gradient-to-br from-royal to-cyan"><Sparkles className="size-3.5 text-white" /></span>
            EMRKraft AI
          </p>
          <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-300 ring-1 ring-white/10">Patient: Ananya Rao · EK-10482</span>
        </div>
        <div className="space-y-3 p-4">
          <div className="ml-auto w-fit max-w-[85%] rounded-xl rounded-tr-sm bg-royal px-3 py-2 text-[11px] text-white">
            Summarise her history and draft today&apos;s note from my dictation.
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
            <Mic className="size-3.5 text-cyan" />
            <div className="flex h-5 flex-1 items-center gap-[3px]">
              {[5, 9, 14, 8, 16, 11, 6, 13, 18, 9, 5, 12, 16, 7, 10, 15, 8, 4, 11, 14, 6, 9, 13, 5].map((h, i) => (
                <span key={i} className="w-[3px] rounded-full bg-cyan/70" style={{ height: h }} />
              ))}
            </div>
            <span className="font-mono text-[10px] text-slate-400">00:42</span>
          </div>
          <AiBubble dark>
            <p className="font-semibold text-white">History summary</p>
            <ul className="mt-1.5 space-y-1 text-slate-300">
              <li>• First seen 15 Oct 2026 with moderate inflammatory acne.</li>
              <li>• On topical adapalene + clindamycin for 4 weeks.</li>
              <li>• Known allergy: penicillin. No adverse effects recorded.</li>
            </ul>
          </AiBubble>
          <AiBubble dark>
            <div className="flex items-center justify-between">
              <p className="font-semibold text-white">Draft clinical note</p>
              <span className="rounded-full bg-amber-400/10 px-2 py-0.5 text-[9.5px] font-semibold text-amber-300">Needs doctor review</span>
            </div>
            <p className="mt-1.5 text-slate-300">Acne vulgaris, Grade II — improving. Reduced papules on cheeks, few comedones on forehead. Continue current regimen; review in 6 weeks.</p>
            <div className="mt-2.5 flex gap-2">
              <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-navy"><Check className="size-3" /> Accept &amp; edit</span>
              <span className="rounded-full px-2.5 py-1 text-[10px] font-semibold text-slate-300 ring-1 ring-white/15">Discard</span>
            </div>
          </AiBubble>
        </div>
        <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
          <div className="flex h-8 flex-1 items-center rounded-lg bg-white/5 px-3 text-[11px] text-slate-500 ring-1 ring-white/10">Ask about this patient&apos;s record…</div>
          <span className="flex size-8 items-center justify-center rounded-lg bg-royal text-white"><ArrowUpRight className="size-4" /></span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Dermatology: before / after comparison ---------------- */
export function DermCompareVisual({ className }: { className?: string }) {
  return (
    <AppWindow path="patients/EK-10482/photos" label="Dermatology clinical photography with before-and-after comparison and structured diagnosis (illustrative placeholders, no real patient images)" className={className}>
      <div className="bg-slate-50/70 p-3 sm:p-4">
        <Panel title="Clinical photos · Face, left profile" action={<Chip tone="violet"><Camera className="size-2.5" /> Compare</Chip>}>
          <div className="relative grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white">
            {[
              { label: "Before · 15 Oct", dots: 9, bg: "from-orange-100 via-rose-100 to-orange-200" },
              { label: "After · 12 Nov", dots: 3, bg: "from-orange-50 via-amber-50 to-orange-100" },
            ].map((s) => (
              <div key={s.label} className={cn("relative aspect-[4/3] bg-gradient-to-br", s.bg)}>
                {Array.from({ length: s.dots }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute size-2 rounded-full bg-rose-400/60 ring-2 ring-rose-300/40"
                    style={{ left: `${18 + ((i * 37) % 62)}%`, top: `${22 + ((i * 53) % 56)}%` }}
                  />
                ))}
                <span className="absolute bottom-2 left-2 rounded-full bg-navy/80 px-2 py-0.5 text-[9.5px] font-semibold text-white">{s.label}</span>
              </div>
            ))}
            <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white shadow" />
            <span className="absolute top-1/2 left-1/2 flex size-6 -translate-1/2 items-center justify-center rounded-full bg-white text-[10px] font-bold text-navy shadow-soft">↔</span>
          </div>
        </Panel>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Panel title="Structured diagnosis">
            <div className="flex flex-wrap gap-1.5">
              <Chip tone="royal">Acne vulgaris</Chip>
              <Chip tone="violet">Grade II</Chip>
              <Chip>Face</Chip>
              <Chip tone="green">Improving</Chip>
            </div>
          </Panel>
          <Panel title="Lesion morphology">
            <div className="flex flex-wrap gap-1.5">
              <Chip tone="royal">Comedones</Chip>
              <Chip tone="royal">Papules</Chip>
              <Chip>Pustules</Chip>
              <Chip>Nodules</Chip>
            </div>
          </Panel>
        </div>
      </div>
    </AppWindow>
  );
}
