import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Lead-generation guides",
  description:
    "Practical guides for local service and B2B businesses on ad accounts, exclusive inquiries, email reporting, and capacity.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <div className="page-hero-copy">
            <p className="eyebrow">Business guides</p>
            <h1>Notes for companies that buy their own demand.</h1>
            <p className="lede">
              Short, practical guides on ad-account ownership, exclusive inbound
              inquiries, written reporting, and preparing the team before paid leads
              start.
            </p>
          </div>
        </div>
      </header>
      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Guides</p>
            <h2>Ownership, exclusivity, reporting, and readiness.</h2>
            <p>
              Each guide is written for local and B2B businesses. Rankings, lead counts,
              and revenue are not promised.
            </p>
          </div>
          <div className="guide-grid">
            {guides.map((guide, index) => (
              <article className="guide-card" key={guide.slug}>
                <p className="guide-index">{String(index + 1).padStart(2, "0")}</p>
                <p className="guide-meta">
                  <span className="guide-tag">{guide.tag}</span>
                  <span>{guide.readMinutes} min read</span>
                  <span className="guide-date">{guide.dateLabel}</span>
                </p>
                <h2>
                  <Link href={`/blog/${guide.slug}`}>{guide.title}</Link>
                </h2>
                <p>{guide.description}</p>
                <p className="guide-card-link">
                  <Link href={`/blog/${guide.slug}`}>Read the guide</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
