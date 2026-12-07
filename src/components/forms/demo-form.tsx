"use client";

import { demoRequestSchema, doctorCountOptions, specialtyOptions } from "@/lib/schemas";
import { Honeypot, SelectField, TextAreaField, TextField } from "./fields";
import { FormError, FormSuccess, SubmitButton } from "./form-states";
import { useFormSubmit } from "./use-form-submit";

export function DemoForm() {
  const { status, errors, message, onSubmit, clearError, reset } = useFormSubmit("New demo request", demoRequestSchema);

  if (status === "success") {
    return (
      <FormSuccess title="Demo request received" onReset={reset}>
        Thank you. Our team will reach out shortly to schedule a walkthrough tailored to your practice.
      </FormSuccess>
    );
  }

  return (
    <form onSubmit={onSubmit} onChange={(e) => clearError((e.target as unknown as HTMLInputElement).name)} noValidate className="relative grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" name="name" autoComplete="name" placeholder="Dr. Full Name" error={errors.name} />
        <TextField label="Email" name="email" type="email" autoComplete="email" placeholder="you@clinic.com" error={errors.email} />
        <TextField label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" error={errors.phone} />
        <TextField label="Organization" name="organization" autoComplete="organization" placeholder="Clinic or hospital name" error={errors.organization} />
        <SelectField label="Medical specialty" name="specialty" options={specialtyOptions} placeholder="Select specialty" error={errors.specialty} />
        <SelectField label="Number of doctors" name="doctors" options={doctorCountOptions} placeholder="Select range" error={errors.doctors} />
      </div>
      <TextAreaField label="Message" name="message" optional placeholder="Tell us about your practice and what you'd like to see." error={errors.message} />
      <Honeypot />
      {status === "error" && <FormError message={message} />}
      <SubmitButton loading={status === "loading"}>Request a Demo</SubmitButton>
      <p className="text-center text-xs text-muted">
        By submitting, you agree to our{" "}
        <a href="/privacy/" className="font-medium text-ink underline underline-offset-2">
          Privacy Policy
        </a>
        . We only use your details to respond to this request.
      </p>
    </form>
  );
}
