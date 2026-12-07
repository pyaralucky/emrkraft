import { FeaturePage } from "@/components/sections/feature-page";
import { multiClinicPage as content } from "@/content/feature-pages";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: content.path,
  keywords: content.keywords,
});

export default function Page() {
  return <FeaturePage content={content} />;
}
