import {
  BarChart3,
  Building2,
  CalendarCheck,
  FileHeart,
  MessageCircleHeart,
  Network,
  Pill,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Single source of truth for what the website advertises.
 *
 * IMPORTANT: set `planned: true` on anything that is not live in the product
 * yet — it renders with a visible "Planned" badge. Remove the flag when the
 * capability ships. Never list something here that is neither built nor planned.
 */
export type Bullet = { text: string; planned?: boolean };

export type Capability = {
  icon: LucideIcon;
  title: string;
  summary: string;
  href: string;
  bullets: Bullet[];
};

export const capabilities: Capability[] = [
  {
    icon: FileHeart,
    title: "Electronic Medical Records",
    summary: "A complete, structured patient record that is fast to write and easy to read.",
    href: "/platform/electronic-medical-records",
    bullets: [
      { text: "Digital patient profiles" },
      { text: "Complete medical history" },
      { text: "Clinical documentation" },
      { text: "Diagnosis and treatment records" },
    ],
  },
  {
    icon: Pill,
    title: "Smart Prescriptions",
    summary: "Write clear, consistent prescriptions in seconds instead of minutes.",
    href: "/platform/smart-prescriptions",
    bullets: [
      { text: "Intelligent prescription generation" },
      { text: "Drug database integration" },
      { text: "Dosage and frequency templates" },
      { text: "Digital prescription sharing" },
    ],
  },
  {
    icon: CalendarCheck,
    title: "Practice Management",
    summary: "Run the front desk, the queue and the billing counter from one place.",
    href: "/platform/practice-management",
    bullets: [
      { text: "Appointment scheduling" },
      { text: "Queue management" },
      { text: "Billing and invoicing" },
      { text: "Patient communication" },
    ],
  },
  {
    icon: Sparkles,
    title: "AI Clinical Assistant",
    summary: "Assistance that drafts, summarises and retrieves — while you stay in control.",
    href: "/platform/ai-clinical-assistant",
    bullets: [
      { text: "AI-assisted clinical documentation" },
      { text: "Medical summarization" },
      { text: "Clinical workflow assistance" },
      { text: "Intelligent patient record retrieval" },
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics and Insights",
    summary: "See how your practice is really performing, without spreadsheets.",
    href: "/platform#analytics",
    bullets: [
      { text: "Practice performance" },
      { text: "Patient statistics" },
      { text: "Revenue analytics" },
      { text: "Clinical reporting" },
    ],
  },
  {
    icon: MessageCircleHeart,
    title: "Patient Engagement",
    summary: "Keep patients informed between visits and reduce missed appointments.",
    href: "/platform#engagement",
    bullets: [
      { text: "Appointment reminders" },
      { text: "Digital prescriptions and reports" },
      { text: "Patient portals", planned: true },
      { text: "WhatsApp integration", planned: true },
    ],
  },
  {
    icon: Building2,
    title: "Multi-clinic Management",
    summary: "One organization, many locations, a single consistent way of working.",
    href: "/platform/multi-clinic-management",
    bullets: [
      { text: "Multiple locations" },
      { text: "Centralized administration" },
      { text: "Staff roles and permissions" },
      { text: "Organization-level analytics" },
    ],
  },
  {
    icon: Network,
    title: "Interoperability",
    summary: "Designed so that your data can move securely to where care happens.",
    href: "/platform#interoperability",
    bullets: [
      { text: "API integrations" },
      { text: "ABDM-ready architecture", planned: true },
      { text: "FHIR-compatible data exchange", planned: true },
      { text: "Third-party healthcare integrations", planned: true },
    ],
  },
];

export const aiCapabilities: (Bullet & { detail: string })[] = [
  { text: "AI-powered clinical documentation", detail: "Turn consultation inputs into structured draft notes you review and sign." },
  { text: "Medical history summarization", detail: "Get the essentials of a long record before the patient sits down." },
  { text: "Intelligent prescription assistance", detail: "Suggested templates and dosage patterns based on how you prescribe." },
  { text: "Voice-to-clinical-notes workflows", detail: "Dictate naturally; receive a structured draft note.", planned: true },
  { text: "Patient record search", detail: "Ask in plain language and find the right visit, report or prescription." },
  { text: "Administrative automation", detail: "Reduce repetitive front-desk and follow-up work." },
  { text: "Clinical decision support assistance", detail: "Contextual prompts that support — never replace — your judgment.", planned: true },
];
