import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <Button type="submit" size="lg" disabled={loading} className="w-full">
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {loading ? "Sending…" : children}
    </Button>
  );
}

export function FormError({ message }: { message: string }) {
  return (
    <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
      {message}
    </div>
  );
}

export function FormSuccess({ title, children, onReset }: { title: string; children: ReactNode; onReset: () => void }) {
  return (
    <div role="status" className="flex flex-col items-center px-4 py-12 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
        <CheckCircle2 className="size-7" aria-hidden />
      </span>
      <h3 className="mt-6 font-display text-2xl font-bold text-navy">{title}</h3>
      <p className="mt-2 max-w-sm text-muted">{children}</p>
      <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-royal hover:underline">
        Send another response
      </button>
    </div>
  );
}
