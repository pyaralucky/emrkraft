import { ButtonLink } from "@/components/ui/button";
import { HeroBackdrop } from "@/components/sections/page-hero";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80dvh] items-center justify-center px-5 pt-24 text-center">
      <HeroBackdrop />
      <div>
        <p className="font-display text-sm font-bold tracking-widest text-royal">404</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">This page could not be found.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page may have moved, or the link may be incorrect.</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
