import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guides, type GuideBlock } from "@/lib/guides";
import { site } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical: `/blog/${guide.slug}`,
    },
  };
}

function GuideBody({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        if (block.type === "p") return <p key={index}>{block.text}</p>;
        if (block.type === "h2") return <h2 key={index}>{block.text}</h2>;
        if (block.type === "note") {
          return (
            <p className="condition-note" key={index}>
              {block.text}
            </p>
          );
        }
        const List = block.type === "ol" ? "ol" : "ul";
        return (
          <List key={index}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${guide.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="page-hero article-hero">
        <div className="wrap">
          <p className="eyebrow">
            <Link href="/blog">Business guides</Link>
          </p>
          <p className="guide-meta">
            <span className="guide-tag">{guide.tag}</span>
          </p>
          <h1>{guide.title}</h1>
          <p className="lede">{guide.description}</p>
          <p className="article-byline">
            {site.name} · {guide.dateLabel} · {guide.readMinutes} min read
          </p>
        </div>
      </header>
      <section className="section band">
        <article className="wrap article-shell">
          <GuideBody blocks={guide.body} />
          <aside className="article-cta">
            <p className="eyebrow">Written market audit</p>
            <h2>Send the business and the market.</h2>
            <p>
              MetroReach Group replies by email within 24 hours. No sales calls. No phone
              tag.
            </p>
            <div className="cta-actions">
              <Link className="button" href="/#audit">
                Request the audit
              </Link>
              <Link className="button button-ghost" href="/blog">
                All guides
              </Link>
            </div>
          </aside>
        </article>
      </section>
    </>
  );
}
