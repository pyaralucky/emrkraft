import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { absoluteUrl } from "@/lib/site";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/platform", priority: 0.9 },
  { path: "/platform/electronic-medical-records", priority: 0.9 },
  { path: "/platform/ai-clinical-assistant", priority: 0.9 },
  { path: "/platform/practice-management", priority: 0.8 },
  { path: "/platform/smart-prescriptions", priority: 0.8 },
  { path: "/platform/multi-clinic-management", priority: 0.8 },
  { path: "/solutions", priority: 0.8 },
  { path: "/specialties", priority: 0.8 },
  { path: "/specialties/dermatology-emr", priority: 0.9 },
  { path: "/specialties/general-practice-emr", priority: 0.8 },
  { path: "/security", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/request-demo", priority: 0.9 },
  { path: "/insights", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...routes.map((r) => ({ url: absoluteUrl(r.path), lastModified: now, changeFrequency: "monthly" as const, priority: r.priority })),
    ...posts.map((p) => ({ url: absoluteUrl(`/insights/${p.slug}`), lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
