import { Baby, Bone, Brain, HeartPulse, LayoutGrid, ScanFace, Stethoscope, Venus, type LucideIcon } from "lucide-react";

export type Specialty = { icon: LucideIcon; name: string; blurb: string; href: string; featured?: boolean };

export const specialties: Specialty[] = [
  { icon: ScanFace, name: "Dermatology", blurb: "Skin examination templates, clinical photography and before-and-after comparison.", href: "/specialties/dermatology-emr", featured: true },
  { icon: Stethoscope, name: "General Medicine", blurb: "Fast consultations, chronic-care follow-ups and everyday prescriptions.", href: "/specialties/general-practice-emr" },
  { icon: Baby, name: "Pediatrics", blurb: "Child-friendly records with age-aware documentation and family context.", href: "/specialties#pediatrics" },
  { icon: Venus, name: "Gynecology", blurb: "Structured histories and longitudinal records across visits.", href: "/specialties#gynecology" },
  { icon: HeartPulse, name: "Cardiology", blurb: "Vitals trends, investigation records and long-term medication tracking.", href: "/specialties#cardiology" },
  { icon: Bone, name: "Orthopedics", blurb: "Examination notes, imaging attachments and rehabilitation follow-ups.", href: "/specialties#orthopedics" },
  { icon: Brain, name: "Psychiatry", blurb: "Narrative-friendly notes with strict privacy and access controls.", href: "/specialties#psychiatry" },
  { icon: LayoutGrid, name: "Other Specialties", blurb: "Configurable templates that adapt to the way your specialty works.", href: "/specialties#other" },
];

export const dermatologyFeatures = [
  "Dermatology-focused consultation templates",
  "Skin examination documentation",
  "Clinical photography management",
  "Before-and-after image comparison",
  "Structured dermatological diagnosis",
  "Treatment and follow-up records",
  "Dermatology prescription templates",
];
