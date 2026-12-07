"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  AnalyticsScreen,
  AppointmentsScreen,
  ConsultationScreen,
  DoctorDashboardScreen,
  PrescriptionScreen,
  RegistrationScreen,
  TimelineScreen,
} from "@/components/mockups/screens";

const tabs = [
  { id: "dashboard", label: "Doctor dashboard", caption: "Start the day knowing exactly who is waiting and what needs attention.", Screen: DoctorDashboardScreen },
  { id: "registration", label: "Patient registration", caption: "Register a patient in under a minute, with duplicate checks built in.", Screen: RegistrationScreen },
  { id: "timeline", label: "Patient timeline", caption: "Every visit, prescription, photo and report in one chronological view.", Screen: TimelineScreen },
  { id: "consultation", label: "Consultation", caption: "Structured notes, vitals and templates designed around the consult.", Screen: ConsultationScreen },
  { id: "prescription", label: "Prescription builder", caption: "Search, template and share a clear prescription in seconds.", Screen: PrescriptionScreen },
  { id: "appointments", label: "Appointments", caption: "A calm calendar and a live queue for the whole front desk.", Screen: AppointmentsScreen },
  { id: "analytics", label: "Analytics", caption: "Understand consultations, collections and patient mix at a glance.", Screen: AnalyticsScreen },
] as const;

export function ProductTour() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { Screen, caption, id } = tabs[active];

  return (
    <div>
      <div role="tablist" aria-label="Product screens" className="mx-auto flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-line bg-white p-1.5 shadow-soft [scrollbar-width:none] sm:w-fit">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            id={`tour-tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls="tour-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
              setActive(next);
              document.getElementById(`tour-tab-${tabs[next].id}`)?.focus();
            }}
            className={cn(
              "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              i === active ? "text-white" : "text-muted hover:text-navy",
            )}
          >
            {i === active && <motion.span layoutId="tour-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", duration: 0.5, bounce: 0.15 }} />}
            <span className="relative">{tab.label}</span>
          </button>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-xl text-center text-muted">{caption}</p>
      <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${id}`} className="mx-auto mt-8 max-w-5xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={id}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-5 text-center text-xs text-slate-400">Illustrative interface. All patient data shown is fictional sample data.</p>
    </div>
  );
}
