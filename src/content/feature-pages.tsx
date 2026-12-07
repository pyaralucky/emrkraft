import {
  Activity, BadgeCheck, BarChart3, BellRing, Building2, CalendarCheck, Camera, ClipboardList, FileSearch, FileText,
  GitCompareArrows, History, KeyRound, LayoutTemplate, ListChecks, Mic, Pill, Receipt, ScanFace, Search, Share2,
  ShieldCheck, Sparkles, Stethoscope, Timer, UserRoundCheck, Users, Workflow,
} from "lucide-react";
import type { FeaturePageContent } from "@/components/sections/feature-page";
import {
  AiAssistantVisual, AnalyticsScreen, AppointmentsScreen, ConsultationScreen, DermCompareVisual,
  DoctorDashboardScreen, PrescriptionScreen, TimelineScreen,
} from "@/components/mockups/screens";

type Page = FeaturePageContent & { metaTitle: string; metaDescription: string; keywords: string[] };

const platform = { name: "Platform", path: "/platform" };
const specialtiesCrumb = { name: "Specialties", path: "/specialties" };

export const emrPage: Page = {
  path: "/platform/electronic-medical-records",
  metaTitle: "Electronic Medical Records Software for Doctors & Clinics",
  metaDescription:
    "EMRKraft's electronic medical records give doctors structured digital patient records, complete medical history and fast clinical documentation in one secure platform.",
  keywords: ["Electronic Medical Records Software India", "EMR Software for Doctors", "Digital Patient Records"],
  breadcrumb: [platform, { name: "Electronic Medical Records", path: "/platform/electronic-medical-records" }],
  eyebrow: "Electronic Medical Records",
  title: "The patient record, rebuilt around the consultation.",
  description:
    "Structured digital patient records that are quick to write during a busy OPD and effortless to read at the next visit.",
  visual: <TimelineScreen />,
  highlightsTitle: "Everything about a patient, in one place.",
  highlights: [
    { icon: Users, title: "Digital patient profiles", body: "Demographics, allergies, chronic conditions and contact details — captured once, available everywhere." },
    { icon: History, title: "Complete medical history", body: "A chronological timeline of every visit, prescription, investigation and attachment." },
    { icon: FileText, title: "Clinical documentation", body: "Structured notes for complaints, examination, diagnosis and plan, with templates you control." },
    { icon: ClipboardList, title: "Diagnosis & treatment records", body: "Record diagnoses in a consistent, searchable form alongside the treatment given." },
    { icon: Camera, title: "Attachments & images", body: "Keep reports, clinical photographs and documents attached to the visit they belong to." },
    { icon: Search, title: "Find anything quickly", body: "Search across patients and records so the right information surfaces when you need it." },
  ],
  deepDives: [
    {
      eyebrow: "Consultation",
      title: "Document while you consult, not after.",
      body: "The consultation screen keeps notes, vitals, templates and attachments within reach, so documentation happens as part of the visit.",
      bullets: [{ text: "Structured note sections" }, { text: "Reusable specialty templates" }, { text: "Vitals captured alongside the note" }, { text: "Photos and reports attached to the visit" }],
      visual: <ConsultationScreen />,
    },
    {
      eyebrow: "Continuity",
      title: "A record that makes the next visit better.",
      body: "When a patient returns, their story is already there — active problems, current medication and what changed since last time.",
      bullets: [{ text: "Active problem list" }, { text: "Current and past medication" }, { text: "Follow-up tracking" }, { text: "AI-generated history summaries you can verify" }],
    },
  ],
  faqs: [
    { q: "Can we move existing patient records into EMRKraft?", a: "Data migration depends on the format of your existing records. Talk to our team during your demo and we will assess what can be imported for your practice." },
    { q: "Can I customise the consultation templates?", a: "Yes. Templates are designed to adapt to your specialty and the way you document, rather than forcing a single fixed format." },
    { q: "Who can see a patient's record?", a: "Access is governed by role-based permissions, and access to records is logged. See our Security page for the principles we build on." },
  ],
};

export const aiPage: Page = {
  path: "/platform/ai-clinical-assistant",
  metaTitle: "AI Clinical Assistant — AI Powered EMR for Doctors",
  metaDescription:
    "EMRKraft's AI clinical assistant helps doctors with clinical documentation, medical history summaries, prescription assistance and patient record search — always under clinician control.",
  keywords: ["AI Powered EMR", "AI clinical documentation", "AI medical scribe India", "EMR Software for Doctors"],
  breadcrumb: [platform, { name: "AI Clinical Assistant", path: "/platform/ai-clinical-assistant" }],
  eyebrow: "AI Intelligence",
  title: "Meet the intelligence behind your practice.",
  description:
    "An assistant woven into the record itself — drafting notes, summarising histories and finding information, so you can spend the consultation with the patient.",
  visual: (
    <div className="rounded-[2rem] bg-navy p-6 sm:p-12">
      <AiAssistantVisual className="mx-auto max-w-xl" />
    </div>
  ),
  highlightsTitle: "Assistance where clinical work actually happens.",
  highlightsDescription: "AI should support clinical expertise, not replace clinical judgment. Every AI output in EMRKraft is a draft for the clinician to review.",
  highlights: [
    { icon: FileText, title: "AI-powered clinical documentation", body: "Turn consultation inputs into structured draft notes that you review, edit and sign." },
    { icon: History, title: "Medical history summarization", body: "Get the essentials of a long patient record in a few lines before the visit begins." },
    { icon: Pill, title: "Intelligent prescription assistance", body: "Suggested templates and dosage patterns that reflect how you usually prescribe." },
    { icon: Mic, title: "Voice-to-clinical-notes", body: "Dictate naturally during the consult and receive a structured draft note.", planned: true },
    { icon: FileSearch, title: "Patient record search", body: "Ask in plain language to find the right visit, report or prescription." },
    { icon: Workflow, title: "Administrative automation", body: "Reduce repetitive front-desk, reminder and follow-up work." },
    { icon: Stethoscope, title: "Clinical decision support assistance", body: "Contextual prompts designed to support — never replace — your own judgment.", planned: true },
  ],
  deepDives: [
    {
      eyebrow: "Our principles",
      title: "The clinician is always in control.",
      body: "We design AI features around a simple rule: the assistant proposes, the doctor decides.",
      bullets: [
        { text: "AI output is clearly labelled as a draft" },
        { text: "Nothing enters the record without clinician review" },
        { text: "Summaries are drawn from the patient's own record" },
        { text: "AI features are assistive tools, not diagnostic devices" },
      ],
    },
  ],
  faqs: [
    { q: "Does the AI make clinical decisions?", a: "No. EMRKraft's AI features assist with documentation, summarisation and retrieval. Clinical decisions always remain with the treating clinician, who reviews every AI-generated draft." },
    { q: "Can AI-generated content be wrong?", a: "Yes — like any AI system, it can make mistakes. That is why outputs are presented as drafts that require clinician review before they become part of the record." },
    { q: "Which AI features are available today?", a: "Features marked \"Planned\" on this page are on our roadmap and not yet generally available. Ask for the current status during your demo." },
    { q: "How is patient data handled by AI features?", a: "AI features follow the same access controls as the rest of the platform. We will walk you through data handling in detail during evaluation." },
  ],
  cta: { title: "See the AI assistant in a real workflow.", description: "Book a walkthrough and see how assisted documentation fits into your consultations." },
};

export const practicePage: Page = {
  path: "/platform/practice-management",
  metaTitle: "Clinic & Medical Practice Management Software",
  metaDescription:
    "Appointment scheduling, queue management, billing, invoicing and patient communication — EMRKraft's practice management software keeps your clinic running smoothly.",
  keywords: ["Clinic Management Software", "Medical Practice Management Software", "Hospital Management Software", "appointment scheduling software for doctors"],
  breadcrumb: [platform, { name: "Practice Management", path: "/platform/practice-management" }],
  eyebrow: "Practice Management",
  title: "A calmer clinic, from front desk to follow-up.",
  description: "Scheduling, queues, billing and patient communication working together with the clinical record — not in a separate system.",
  visual: <AppointmentsScreen />,
  highlightsTitle: "Run the whole practice from one platform.",
  highlights: [
    { icon: CalendarCheck, title: "Appointment scheduling", body: "A clear calendar for every doctor, with day, week and month views." },
    { icon: Timer, title: "Queue management", body: "A live queue so the front desk and the doctor always see the same picture." },
    { icon: Receipt, title: "Billing & invoicing", body: "Generate bills from the visit itself and keep collections organised." },
    { icon: BellRing, title: "Patient communication", body: "Appointment reminders and follow-up nudges that reduce no-shows." },
    { icon: BarChart3, title: "Analytics & insights", body: "Consultations, collections and patient mix, visible at a glance." },
    { icon: UserRoundCheck, title: "Roles for your team", body: "Give reception, nursing and doctors the access each role needs." },
  ],
  deepDives: [
    {
      eyebrow: "Daily operations",
      title: "Start the day with a clear picture.",
      body: "The dashboard brings together today's appointments, the waiting queue and pending work so nothing slips.",
      bullets: [{ text: "Today's schedule and queue" }, { text: "Follow-ups due" }, { text: "Pending notes and prescriptions" }, { text: "Simple task reminders" }],
      visual: <DoctorDashboardScreen />,
    },
    {
      eyebrow: "Analytics",
      title: "Understand your practice without spreadsheets.",
      body: "Practice analytics turn everyday activity into a clear view of performance.",
      bullets: [{ text: "Practice performance" }, { text: "Patient statistics" }, { text: "Revenue analytics" }, { text: "Clinical reporting" }],
      visual: <AnalyticsScreen />,
    },
  ],
  faqs: [
    { q: "Is practice management separate from the EMR?", a: "No. Appointments, billing and the clinical record live in the same platform, so information flows from booking to consultation to invoice." },
    { q: "Can front-desk staff use it without seeing clinical notes?", a: "Yes. Role-based access lets you decide what each role can view and do." },
    { q: "Do you support WhatsApp reminders?", a: "WhatsApp integration is on our roadmap and marked as planned. Ask our team about current reminder channels during your demo." },
  ],
};

export const rxPage: Page = {
  path: "/platform/smart-prescriptions",
  metaTitle: "Smart Digital Prescription Software for Doctors",
  metaDescription:
    "Write clear digital prescriptions in seconds with EMRKraft: medicine search, dosage and frequency templates, and digital prescription sharing with patients.",
  keywords: ["digital prescription software", "e-prescription software India", "EMR Software for Doctors"],
  breadcrumb: [platform, { name: "Smart Prescriptions", path: "/platform/smart-prescriptions" }],
  eyebrow: "Smart Prescriptions",
  title: "Clear, consistent prescriptions in seconds.",
  description: "A prescription builder that remembers how you prescribe — with fast medicine search, dosage templates and digital sharing.",
  visual: <PrescriptionScreen />,
  highlightsTitle: "Less typing. Fewer errors. Better legibility.",
  highlights: [
    { icon: Sparkles, title: "Intelligent prescription generation", body: "Start from the diagnosis or a saved template and adjust, instead of typing from scratch." },
    { icon: Search, title: "Drug database integration", body: "Search medicines by brand or generic name as you type." },
    { icon: LayoutTemplate, title: "Dosage & frequency templates", body: "One-tap dosage patterns and durations for the medicines you use most." },
    { icon: Share2, title: "Digital prescription sharing", body: "Share a clean, legible prescription with the patient digitally or print it." },
    { icon: ListChecks, title: "Advice & follow-up", body: "Add instructions, investigations and the next visit date in the same flow." },
    { icon: History, title: "Part of the record", body: "Every prescription is stored in the patient timeline for the next visit." },
  ],
  deepDives: [
    {
      eyebrow: "Responsible prescribing",
      title: "You prescribe. The software assists.",
      body: "EMRKraft helps you write prescriptions faster and more legibly. Responsibility for every prescription remains with the prescribing doctor.",
      bullets: [{ text: "Allergies shown alongside the patient" }, { text: "Templates you create and control" }, { text: "Doctor sign-off before sharing" }, { text: "Complete prescription history" }],
    },
  ],
  faqs: [
    { q: "Can I create my own prescription templates?", a: "Yes. Save the combinations you prescribe frequently and reuse them with one tap, adjusting for each patient." },
    { q: "Can prescriptions carry my clinic's letterhead?", a: "Prescriptions are generated in a clean, printable layout with your practice details. Ask about layout options in your demo." },
    { q: "How do patients receive digital prescriptions?", a: "Prescriptions can be shared digitally or printed. Available sharing channels will be confirmed during onboarding." },
  ],
};

export const multiClinicPage: Page = {
  path: "/platform/multi-clinic-management",
  metaTitle: "Multi-clinic Management Software for Healthcare Groups",
  metaDescription:
    "Manage multiple clinic locations with centralized administration, staff roles and permissions, and organization-level analytics on EMRKraft.",
  keywords: ["multi clinic management software", "Hospital Management Software", "Clinic Management Software", "healthcare chain software India"],
  breadcrumb: [platform, { name: "Multi-clinic Management", path: "/platform/multi-clinic-management" }],
  eyebrow: "Multi-clinic Management",
  title: "Many locations. One way of working.",
  description: "Give every clinic in your group the same clinical workflows, with the central visibility and control that leadership needs.",
  visual: <AnalyticsScreen />,
  highlightsTitle: "Built to grow with your organization.",
  highlights: [
    { icon: Building2, title: "Multiple locations", body: "Add clinics and departments under a single organization account." },
    { icon: Workflow, title: "Centralized administration", body: "Manage settings, templates and catalogues once and apply them everywhere." },
    { icon: KeyRound, title: "Staff roles & permissions", body: "Define who can see and do what, per role and per location." },
    { icon: BarChart3, title: "Organization-level analytics", body: "Compare locations and see the whole organization in one view." },
    { icon: Users, title: "A shared patient record", body: "Patients are recognised across locations, with access governed by your policies." },
    { icon: ShieldCheck, title: "Consistent governance", body: "Audit logs and access controls apply uniformly across the organization." },
  ],
  deepDives: [
    {
      eyebrow: "Standardisation",
      title: "Standardise what matters. Flex where it helps.",
      body: "Set organization-wide standards for documentation and workflows, while letting each specialty and location keep the templates that suit them.",
      bullets: [{ text: "Organization-wide templates" }, { text: "Location-level configuration" }, { text: "Central user management" }, { text: "Scalable SaaS infrastructure" }],
    },
  ],
  faqs: [
    { q: "Can a doctor work across more than one location?", a: "Yes. A user can be given roles at multiple locations within the same organization." },
    { q: "Can each clinic keep its own settings?", a: "Yes. Organization-wide defaults can be combined with location-level configuration." },
    { q: "Is EMRKraft suitable for hospitals?", a: "EMRKraft is designed to scale from independent practitioners to multi-department institutions. Share your requirements and we will tell you candidly how well we fit today." },
  ],
};

export const dermPage: Page = {
  path: "/specialties/dermatology-emr",
  metaTitle: "Dermatology EMR Software — Built for Skin Clinics",
  metaDescription:
    "EMRKraft's dermatology EMR offers skin examination templates, clinical photography management, before-and-after comparison and dermatology prescription templates.",
  keywords: ["Dermatology EMR Software", "dermatology clinic software India", "skin clinic management software", "EMR for dermatologists"],
  breadcrumb: [specialtiesCrumb, { name: "Dermatology EMR", path: "/specialties/dermatology-emr" }],
  eyebrow: "Dermatology EMR",
  title: "An EMR that sees dermatology the way you do.",
  description: "Dermatology is visual, longitudinal and template-driven. EMRKraft is designed around exactly that.",
  visual: <DermCompareVisual className="mx-auto max-w-3xl" />,
  highlightsTitle: "Purpose-built for dermatology practice.",
  highlights: [
    { icon: LayoutTemplate, title: "Dermatology consultation templates", body: "Templates for common presentations so a follow-up takes moments to document." },
    { icon: ScanFace, title: "Skin examination documentation", body: "Capture site, morphology and distribution in a structured, consistent way." },
    { icon: Camera, title: "Clinical photography management", body: "Organise clinical photographs by patient, body site and visit." },
    { icon: GitCompareArrows, title: "Before-and-after comparison", body: "Compare images across visits side by side to assess and demonstrate progress." },
    { icon: BadgeCheck, title: "Structured dermatological diagnosis", body: "Record diagnosis, grade and site in a form that stays searchable." },
    { icon: Activity, title: "Treatment & follow-up records", body: "Track treatment response and procedures over the full course of care." },
    { icon: Pill, title: "Dermatology prescription templates", body: "Topical and systemic regimens saved as templates you can adjust per patient." },
  ],
  deepDives: [
    {
      eyebrow: "Consultation",
      title: "From examination to prescription without friction.",
      body: "Notes, photos and prescriptions sit together in one consultation flow, so the visual record and the written record never drift apart.",
      bullets: [{ text: "Templates for common conditions" }, { text: "Photos attached to the visit" }, { text: "Regimen templates for prescriptions" }, { text: "Follow-up scheduling in the same flow" }],
      visual: <ConsultationScreen />,
    },
    {
      eyebrow: "Privacy",
      title: "Clinical images deserve extra care.",
      body: "Clinical photographs are sensitive personal data. Access follows the same role-based controls and audit logging as the rest of the record.",
      bullets: [{ text: "Role-based access to images" }, { text: "Access logging" }, { text: "Consent captured at registration" }, { text: "Encryption in transit and at rest" }],
    },
  ],
  faqs: [
    { q: "Can I compare photos from different visits?", a: "Yes. Before-and-after comparison lets you view images of the same site from different visits side by side." },
    { q: "Does it support cosmetic and procedural dermatology?", a: "Procedures can be documented alongside consultations. Tell us about your procedure mix in the demo and we will show how it fits." },
    { q: "Are clinical photographs stored securely?", a: "Images are treated as part of the medical record and are subject to the same access controls. See our Security page for details." },
  ],
  cta: { title: "See EMRKraft for dermatology.", description: "Book a walkthrough focused on dermatology workflows and clinical photography." },
};

export const gpPage: Page = {
  path: "/specialties/general-practice-emr",
  metaTitle: "General Practice EMR Software for Physicians & Family Doctors",
  metaDescription:
    "A fast, simple EMR for general practice: quick consultations, chronic-care follow-ups, smart prescriptions and practice management in one platform.",
  keywords: ["EMR Software for Doctors", "general practice EMR", "EMR for physicians India", "Clinic Management Software"],
  breadcrumb: [specialtiesCrumb, { name: "General Practice EMR", path: "/specialties/general-practice-emr" }],
  eyebrow: "General Practice EMR",
  title: "Built for the pace of general practice.",
  description: "High patient volumes, short consultations and long-term relationships. EMRKraft keeps documentation quick and continuity strong.",
  visual: <DoctorDashboardScreen />,
  highlightsTitle: "Speed for today. Continuity for years.",
  highlights: [
    { icon: Timer, title: "Fast consultations", body: "Templates and smart defaults keep documentation in step with a busy OPD." },
    { icon: History, title: "Longitudinal records", body: "See chronic conditions, past visits and medication at a glance." },
    { icon: Pill, title: "Everyday prescriptions", body: "Favourite medicines and dosage templates, one tap away." },
    { icon: BellRing, title: "Follow-up reminders", body: "Keep chronic-care patients returning on schedule." },
    { icon: CalendarCheck, title: "Queue & appointments", body: "Handle walk-ins and bookings in the same live queue." },
    { icon: Sparkles, title: "AI summaries", body: "A short, verifiable summary of the record before each visit." },
  ],
  deepDives: [
    {
      eyebrow: "Chronic care",
      title: "A record that remembers, so you don't have to.",
      body: "For patients you see over many years, the timeline keeps every visit, investigation and medication change in context.",
      bullets: [{ text: "Active problem list" }, { text: "Vitals recorded at every visit" }, { text: "Medication history" }, { text: "Reports attached to visits" }],
      visual: <TimelineScreen />,
    },
  ],
  faqs: [
    { q: "Is EMRKraft suitable for a solo practice?", a: "Yes. Independent practitioners are a core focus: the platform is designed to be simple to run without an IT team." },
    { q: "Can it handle walk-in patients?", a: "Yes. Walk-ins can be registered and added to the live queue in moments." },
    { q: "How long does it take to get started?", a: "Onboarding depends on your practice. We will give you a realistic plan after understanding your setup in the demo." },
  ],
};
