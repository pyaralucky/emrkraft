"use client";

import { contactSchema } from "@/lib/schemas";
import { Honeypot, TextAreaField, TextField } from "./fields";
import { FormError, FormSuccess, SubmitButton } from "./form-states";
import { useFormSubmit } from "./use-form-submit";

export function ContactForm() {
  const { status, errors, message, onSubmit, clearError, reset } = useFormSubmit("New contact message", contactSchema);

  if (status === "success") {
    return (
      <FormSuccess title="Message sent" onReset={reset}>
        Thanks for reaching out. We&apos;ll get back to you as soon as we can.
      </FormSuccess>
    );
  }

  return (
    <form onSubmit={onSubmit} onChange={(e) => clearError((e.target as unknown as HTMLInputElement).name)} noValidate className="relative grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" name="name" autoComplete="name" placeholder="Your name" error={errors.name} />
        <TextField label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email} />
      </div>
      <TextField label="Subject" name="subject" placeholder="How can we help?" error={errors.subject} />
      <TextAreaField label="Message" name="message" rows={6} placeholder="Share a few details…" error={errors.message} />
      <Honeypot />
      {status === "error" && <FormError message={message} />}
      <SubmitButton loading={status === "loading"}>Send Message</SubmitButton>
    </form>
  );
}
