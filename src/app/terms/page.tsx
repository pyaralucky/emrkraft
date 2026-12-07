import { LegalPage } from "@/components/sections/legal-page";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms governing the use of the EMRKraft website, emrkraft.com.",
  path: "/terms",
});

// NOTE: Starter terms for the marketing website only. Have them reviewed by legal counsel before launch.
export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="7 December 2026"
      sections={[
        { heading: "About these terms", body: <p>These terms govern your use of the EMRKraft website at {site.domain}, operated by {site.legalName}. Use of the EMRKraft application is governed by a separate customer agreement.</p> },
        { heading: "Informational content", body: <p>Content on this website is provided for general information about our products. It is not medical advice. Product features described as &ldquo;planned&rdquo; are not yet available and may change.</p> },
        { heading: "Product illustrations", body: <p>Screens shown on this website are illustrative. All patient names and clinical details shown are fictional sample data.</p> },
        { heading: "Acceptable use", body: <p>You agree not to misuse this website, including attempting to disrupt it, gain unauthorised access, or submit false or unlawful information through its forms.</p> },
        { heading: "Intellectual property", body: <p>The EMRKraft name, logo, design and content of this website belong to EMRKraft and may not be used without permission.</p> },
        { heading: "Liability", body: <p>This website is provided &ldquo;as is&rdquo;. To the extent permitted by law, we are not liable for losses arising from reliance on its content.</p> },
        { heading: "Contact", body: <p>Questions about these terms can be sent to <a href={`mailto:${site.email}`} className="font-semibold text-royal underline underline-offset-2">{site.email}</a>.</p> },
      ]}
    />
  );
}
