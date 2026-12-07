import {
  Building, DatabaseBackup, FileClock, Fingerprint, Hospital, KeyRound, Layers, Lock, Puzzle, ServerCog, ShieldCheck,
  Sparkles, Stethoscope, UserRound, type LucideIcon,
} from "lucide-react";

export const segments: { id: string; icon: LucideIcon; title: string; body: string; points: string[] }[] = [
  {
    id: "practitioners",
    icon: UserRound,
    title: "Independent Practitioners",
    body: "Simplify consultations, documentation and patient follow-ups.",
    points: ["Set up without an IT team", "Fast notes and prescriptions", "Reminders that bring patients back"],
  },
  {
    id: "clinics",
    icon: Building,
    title: "Clinics and Specialty Centres",
    body: "Manage appointments, patient records, staff and clinical workflows.",
    points: ["Shared calendar and live queue", "Roles for doctors, nurses and reception", "Specialty-specific templates"],
  },
  {
    id: "hospitals",
    icon: Hospital,
    title: "Hospitals and Healthcare Networks",
    body: "Centralize clinical information and standardize workflows across departments.",
    points: ["Multi-location administration", "Organization-level analytics", "Consistent governance and audit"],
  },
];

export const securityPrinciples: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Lock, title: "Encryption in transit and at rest", body: "Data is encrypted as it moves between your device and our systems, and while it is stored." },
  { icon: KeyRound, title: "Role-based access control", body: "Each user sees only what their role requires, from reception to consultant." },
  { icon: FileClock, title: "Audit logs", body: "Access to and changes in patient records are logged for accountability." },
  { icon: Fingerprint, title: "Secure authentication", body: "Strong authentication practices protect every account." },
  { icon: DatabaseBackup, title: "Backup and disaster recovery", body: "Regular backups and recovery procedures to protect continuity of care." },
  { icon: ShieldCheck, title: "Data privacy controls", body: "Consent, purpose limitation and data minimisation built into workflows." },
  { icon: ServerCog, title: "Secure API architecture", body: "Authenticated, authorised and rate-limited interfaces for every integration." },
];

export const pillars: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Stethoscope, title: "Clinical-first design", body: "Every screen starts from how clinicians actually work, not from how databases are structured." },
  { icon: Sparkles, title: "AI-powered workflows", body: "Assistance embedded in documentation, retrieval and administration — with the clinician in control." },
  { icon: Puzzle, title: "Specialty-focused flexibility", body: "Templates and workflows that adapt to each specialty, beginning with dermatology." },
  { icon: Layers, title: "Scalable SaaS infrastructure", body: "A cloud platform designed to grow from a single practitioner to a multi-location network." },
];
