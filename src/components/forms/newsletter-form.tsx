"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { newsletterSchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { Honeypot } from "./fields";
import { useFormSubmit } from "./use-form-submit";

export function NewsletterForm({ className }: { className?: string }) {
  const { status, errors, message, onSubmit, clearError } = useFormSubmit("New newsletter subscriber", newsletterSchema);

  if (status === "success") {
    return (
      <p role="status" className={cn("flex items-center gap-2 text-sm font-medium text-emerald-400", className)}>
        <CheckCircle2 className="size-4" aria-hidden /> You&apos;re subscribed. Thank you.
      </p>
    );
  }

  const error = errors.email ?? (status === "error" ? message : "");
  return (
    <form onSubmit={onSubmit} onChange={() => clearError("email")} noValidate className={cn("relative", className)}>
      <div className="flex gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@clinic.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
          className="h-11 min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-slate-500 focus:border-cyan focus:outline-none focus:ring-4 focus:ring-cyan/10"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label="Subscribe to newsletter"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-royal text-white transition-colors hover:bg-royal-dark disabled:opacity-60"
        >
          {status === "loading" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
        </button>
      </div>
      <Honeypot />
      {error && (
        <p id="newsletter-error" role="alert" className="mt-2 text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}
