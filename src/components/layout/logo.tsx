import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <defs>
        <linearGradient id="ek-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3157D5" />
          <stop offset="1" stopColor="#36C5F0" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#ek-g)" />
      <path d="M9 16h4l2-5 3 10 2-5h3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)} aria-label="EMRKraft home">
      <LogoMark />
      <span className={cn("font-display text-xl font-extrabold tracking-tight", dark ? "text-white" : "text-navy")}>
        EMR<span className="text-royal">Kraft</span>
      </span>
    </Link>
  );
}
