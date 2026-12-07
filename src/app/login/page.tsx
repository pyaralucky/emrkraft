import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { LogoMark } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";
import { HeroBackdrop } from "@/components/sections/page-hero";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Login",
  description: "Sign in to your EMRKraft workspace.",
  path: "/login",
  noIndex: true,
});

/**
 * The marketing website never handles credentials. Sign-in happens in the EMR
 * application itself, which is deployed separately (NEXT_PUBLIC_APP_URL).
 */
export default function LoginPage() {
  const host = new URL(site.appUrl).host;
  return (
    <section className="relative isolate flex min-h-[88dvh] items-center justify-center px-5 pt-28 pb-16">
      <HeroBackdrop />
      <div className="w-full max-w-md rounded-[1.75rem] border border-line bg-white p-8 text-center shadow-lift sm:p-10">
        <LogoMark className="mx-auto size-12" />
        <h1 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-navy">Sign in to EMRKraft</h1>
        <p className="mt-2 text-muted">Your clinical workspace opens in the secure EMRKraft application.</p>
        <a href={`${site.appUrl}/login`} className={buttonVariants({ size: "lg", className: "mt-8 w-full" })}>
          Continue to {host} <ArrowRight className="size-4" aria-hidden />
        </a>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
          <Lock className="size-3.5" aria-hidden /> Always check that the address reads <span className="font-semibold text-ink">{host}</span>
        </p>
        <div className="mt-8 border-t border-line pt-6 text-sm text-muted">
          New to EMRKraft?{" "}
          <Link href="/request-demo" className="font-semibold text-royal hover:underline">
            Request a demo
          </Link>
        </div>
      </div>
    </section>
  );
}
