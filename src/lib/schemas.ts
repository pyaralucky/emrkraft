import { z } from "zod";

const name = z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long.");
const email = z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address.")).pipe(z.string().max(200));
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9][0-9\s\-()]{6,18}$/, "Please enter a valid phone number.");
/** Honeypot: real people leave this hidden field empty. */
const website = z.string().max(0).optional().or(z.literal(""));

export const specialtyOptions = [
  "Dermatology",
  "General Medicine",
  "Pediatrics",
  "Gynecology",
  "Cardiology",
  "Orthopedics",
  "Psychiatry",
  "Multi-specialty",
  "Other",
] as const;

export const doctorCountOptions = ["Just me", "2–5", "6–20", "21–50", "50+"] as const;

export const demoRequestSchema = z.object({
  name,
  email,
  phone,
  organization: z.string().trim().min(2, "Please enter your clinic or organization.").max(150),
  specialty: z.enum(specialtyOptions, "Please select a specialty."),
  doctors: z.enum(doctorCountOptions, "Please select the number of doctors."),
  message: z.string().trim().max(2000, "Message is too long.").optional().or(z.literal("")),
  website,
});

export const contactSchema = z.object({
  name,
  email,
  subject: z.string().trim().min(3, "Please add a subject.").max(150),
  message: z.string().trim().min(10, "Please tell us a little more.").max(3000, "Message is too long."),
  website,
});

export const newsletterSchema = z.object({ email, website });

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

/** Flattens zod issues into { field: message } for form display. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
