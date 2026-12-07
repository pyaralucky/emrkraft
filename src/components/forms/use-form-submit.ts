"use client";

import { useState, type FormEvent } from "react";
import type { z } from "zod";
import { fieldErrors } from "@/lib/schemas";
import { site } from "@/lib/site";

export type FormStatus = "idle" | "loading" | "success" | "error";

/**
 * The site is hosted as static files (GitHub Pages), so forms are delivered by
 * Web3Forms, which emails each submission to the inbox the access key belongs to.
 * The key is designed to be public; it can only send mail to its owner.
 */
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const fallback = `We couldn't send this right now. Please email us at ${site.email}.`;

/** Client-side validation + delivery, with loading, success and error states. */
export function useFormSubmit(subject: string, schema: z.ZodType) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const { website, ...data } = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      setStatus("idle");
      setMessage("");
      (form.elements.namedItem(Object.keys(errs)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});

    // Honeypot filled in: act as if it worked so bots get no signal.
    if (website) {
      form.reset();
      setStatus("success");
      return;
    }

    if (!ACCESS_KEY) {
      setMessage(fallback);
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...(parsed.data as Record<string, unknown>),
          access_key: ACCESS_KEY,
          subject: `${subject}${data.subject ? `: ${data.subject}` : ""} — ${site.domain}`,
          from_name: "EMRKraft Website",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) {
        setMessage(fallback);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const clearError = (field: string) => errors[field] && setErrors(({ [field]: _removed, ...rest }) => rest);

  return { status, errors, message, onSubmit, clearError, reset: () => setStatus("idle") };
}
