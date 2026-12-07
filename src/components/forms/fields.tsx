import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink shadow-[0_1px_2px_rgb(16_27_45/0.04)] transition-colors placeholder:text-slate-400 focus:border-royal focus:outline-none focus:ring-4 focus:ring-royal/10";

type FieldProps = { label: string; name: string; error?: string; optional?: boolean; hint?: string };

function Wrapper({ label, name, error, optional, hint, children }: FieldProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-navy">
        {label}
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

const aria = (name: string, error?: string) => ({
  id: name,
  name,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${name}-error` : undefined,
});

export function TextField({ label, name, error, optional, hint, className, ...props }: FieldProps & ComponentProps<"input">) {
  return (
    <Wrapper {...{ label, name, error, optional, hint }}>
      <input {...aria(name, error)} className={cn(control, "h-11", error ? "border-red-400" : "border-line", className)} {...props} />
    </Wrapper>
  );
}

export function SelectField({
  label,
  name,
  error,
  optional,
  hint,
  options,
  placeholder,
  className,
  ...props
}: FieldProps & ComponentProps<"select"> & { options: readonly string[]; placeholder: string }) {
  return (
    <Wrapper {...{ label, name, error, optional, hint }}>
      <select {...aria(name, error)} defaultValue="" className={cn(control, "h-11 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%2364748B%22 stroke-width=%222%22 stroke-linecap=%22round%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10", error ? "border-red-400" : "border-line", className)} {...props}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function TextAreaField({ label, name, error, optional, hint, className, ...props }: FieldProps & ComponentProps<"textarea">) {
  return (
    <Wrapper {...{ label, name, error, optional, hint }}>
      <textarea {...aria(name, error)} rows={4} className={cn(control, "py-3", error ? "border-red-400" : "border-line", className)} {...props} />
    </Wrapper>
  );
}

/** Hidden field real users never fill in; bots usually do. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
