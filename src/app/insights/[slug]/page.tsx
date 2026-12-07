import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container, JsonLd } from "@/components/ui/primitives";
import { CtaSection } from "@/components/sections/cta";
import { HeroBackdrop } from "@/components/sections/page-hero";
import { formatDate, getPost, posts } from "@/content/posts";
import { breadcrumbLd, buildMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return buildMetadata({ title: post.title, description: post.description, path: `/insights/${post.slug}`, type: "article", publishedTime: post.date });
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
    mainEntityOfPage: absoluteUrl(`/insights/${post.slug}`),
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: post.title, path: `/insights/${post.slug}` }])} />
      <article className="relative isolate pt-32 pb-10 sm:pt-40">
        <HeroBackdrop />
        <Container className="max-w-3xl">
          <Link href="/insights" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-navy">
            <ArrowLeft className="size-4" aria-hidden /> All insights
          </Link>
          <p className="mt-8 text-xs font-bold tracking-widest text-royal uppercase">{post.category}</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-balance text-navy sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{post.description}</p>
          <p className="mt-6 border-b border-line pb-8 text-sm text-muted">
            EMRKraft Team · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
          </p>
          <div className="mt-10 space-y-10">
            {post.body.map((section, i) => (
              <section key={i} className="space-y-5 text-[17px] leading-[1.8] text-ink">
                {section.heading && <h2 className="font-display text-2xl font-bold tracking-tight text-navy">{section.heading}</h2>}
                {section.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </article>
      <CtaSection />
    </>
  );
}
