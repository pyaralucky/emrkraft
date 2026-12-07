import { LegalPage } from "@/components/sections/legal-page";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How EMRKraft collects, uses and protects personal information on emrkraft.com.",
  path: "/privacy",
});

// NOTE: Starter policy for the marketing website only. Have it reviewed by legal counsel before launch.
export default function PrivacyPage() {
  const mail = <a href={`mailto:${site.email}`} className="font-semibold text-royal underline underline-offset-2">{site.email}</a>;
  return (
    <LegalPage
      title="Privacy Policy"
      updated="7 December 2026"
      sections={[
        { heading: "Scope", body: <p>This policy explains how {site.legalName} (&ldquo;EMRKraft&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information collected through this website, {site.domain}. Patient and clinical data processed within the EMRKraft application is governed by separate agreements with our customers.</p> },
        { heading: "Information we collect", body: <><p>We collect information you choose to give us through our forms: your name, email address, phone number, organization, medical specialty, practice size and any message you send. If you subscribe to our newsletter, we collect your email address.</p><p>If analytics are enabled, we may also collect standard usage information such as pages visited and approximate location derived from your IP address.</p></> },
        { heading: "How we use it", body: <p>We use this information to respond to your enquiry, arrange product demonstrations, send updates you have asked for, and improve our website. We do not sell your personal information.</p> },
        { heading: "Sharing", body: <p>We share information only with service providers who help us operate this website and communicate with you (for example, hosting and email delivery), under appropriate confidentiality obligations, or where required by law.</p> },
        { heading: "Retention", body: <p>We keep enquiry information for as long as needed to respond to you and maintain our business relationship, and delete it when it is no longer required.</p> },
        { heading: "Your rights", body: <p>Subject to applicable law, including India&apos;s Digital Personal Data Protection Act, 2023, you may ask to access, correct or erase your personal data, or withdraw consent, by writing to {mail}.</p> },
        { heading: "Contact", body: <p>For privacy questions or requests, contact us at {mail}.</p> },
      ]}
    />
  );
}
