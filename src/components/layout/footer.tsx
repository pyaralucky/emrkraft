import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {site.tagline} An AI-first EMR and practice management platform for doctors, clinics and healthcare institutions.
            </p>
            <div className="mt-8 max-w-sm">
              <p className="text-sm font-semibold text-white">Insights for modern practices</p>
              <p className="mt-1 text-sm text-slate-400">Occasional notes on clinical workflows, AI and digital health.</p>
              <NewsletterForm className="mt-4" />
            </div>
            <address className="mt-8 max-w-sm text-sm leading-relaxed text-slate-400 not-italic">
              <span className="font-semibold text-slate-200">{site.legalName}</span>
              <br />
              <span className="text-slate-500">Registered office: </span>
              {site.address.lines.join(", ")}
              <br />
              <a href={`tel:${site.phone}`} className="hover:text-white">
                {site.phoneDisplay}
              </a>
            </address>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold text-white">{group.title}</p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} <span className="text-slate-300">{site.legalName}</span> · {site.domain}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            <li><Link href="/security" className="hover:text-white">Security</Link></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
