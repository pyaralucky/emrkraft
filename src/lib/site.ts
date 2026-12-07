export const site = {
  name: "EMRKraft",
  legalName: "EMRKRAFT HEALTHTECH (OPC) PRIVATE LIMITED",
  domain: "emrkraft.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://emrkraft.com").replace(/\/$/, ""),
  appUrl: (process.env.NEXT_PUBLIC_APP_URL ?? "https://app.emrkraft.com").replace(/\/$/, ""),
  tagline: "Intelligence Behind Better Healthcare.",
  description:
    "EMRKraft is an AI-first electronic medical records and practice management platform for doctors, clinics and hospitals — patient records, clinical workflows and intelligent assistance in one connected system.",
  email: "hello@emrkraft.com",
  phone: "+917205028787",
  phoneDisplay: "+91 72050 28787",
  /** Registered address, as on the company's official records. */
  address: {
    lines: ["1, Mayurbhanj, Belgodia Deulasahi", "Baripada, Mayurbhanj – 757001", "Orissa, India"],
    street: "1, Mayurbhanj, Belgodia Deulasahi",
    locality: "Baripada",
    district: "Mayurbhanj",
    region: "Orissa",
    postalCode: "757001",
    country: "IN",
  },
  keywords: [
    "Electronic Medical Records Software India",
    "EMR Software for Doctors",
    "Clinic Management Software",
    "AI Powered EMR",
    "Dermatology EMR Software",
    "Hospital Management Software",
    "Medical Practice Management Software",
    "Digital Patient Records",
  ],
} as const;

export const mainNav = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Specialties", href: "/specialties" },
  { label: "AI Intelligence", href: "/platform/ai-clinical-assistant" },
  { label: "Resources", href: "/insights" },
  { label: "About Us", href: "/about" },
] as const;

export const footerNav = [
  {
    title: "Platform",
    links: [
      { label: "Platform Overview", href: "/platform" },
      { label: "Electronic Medical Records", href: "/platform/electronic-medical-records" },
      { label: "AI Clinical Assistant", href: "/platform/ai-clinical-assistant" },
      { label: "Smart Prescriptions", href: "/platform/smart-prescriptions" },
      { label: "Practice Management", href: "/platform/practice-management" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Solutions Overview", href: "/solutions" },
      { label: "Multi-clinic Management", href: "/platform/multi-clinic-management" },
      { label: "Independent Practitioners", href: "/solutions#practitioners" },
      { label: "Clinics & Specialty Centres", href: "/solutions#clinics" },
      { label: "Hospitals & Networks", href: "/solutions#hospitals" },
    ],
  },
  {
    title: "Specialties",
    links: [
      { label: "All Specialties", href: "/specialties" },
      { label: "Dermatology EMR", href: "/specialties/dermatology-emr" },
      { label: "General Practice EMR", href: "/specialties/general-practice-emr" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About EMRKraft", href: "/about" },
      { label: "Resources & Insights", href: "/insights" },
      { label: "Security", href: "/security" },
      { label: "Contact", href: "/contact" },
      { label: "Request a Demo", href: "/request-demo" },
    ],
  },
] as const;

/** Absolute, canonical URL for a site path (always with a trailing slash, matching the export). */
export const absoluteUrl = (path: string) => `${site.url}${path === "/" || path === "" ? "/" : `${path.replace(/\/$/, "")}/`}`;
