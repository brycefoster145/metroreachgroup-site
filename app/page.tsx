import Link from "next/link";
import { AuditForm } from "@/components/AuditForm";
import { BudgetPlanner } from "@/components/BudgetPlanner";
import { Pricing } from "@/components/Pricing";
import { guides } from "@/lib/guides";
import { industries, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  areaServed: "US",
  description: "Nationwide search and paid media for local service and B2B businesses.",
};

export default function HomePage() {
  const previewGuides = guides.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-rule" aria-hidden="true" />
        <div className="wrap hero-copy">
          <div className="hero-layout">
            <div>
              <p className="eyebrow">Nationwide · Local service · B2B</p>
              <h1>
                Qualified inquiries
                <span>that stay with your company.</span>
              </h1>
              <p className="lede">
                MetroReach Group runs search and paid media for local service and B2B
                businesses. You own the ad accounts. The market audit arrives by email
                within 24 hours.
              </p>
              <div className="hero-actions">
                <a className="button" href="#audit">
                  Request the written audit
                </a>
                <a className="button button-ghost" href="#planner">
                  Plan a monthly budget
                </a>
              </div>
              <p className="hero-meta">
                <span>No sales calls.</span>
                <span>No phone tag.</span>
                <span>Written audits in 24 hours.</span>
              </p>
            </div>
            <aside className="hero-panel" aria-label="Engagement terms">
              <p className="eyebrow">Written terms</p>
              <h2>Clear before any campaign starts.</h2>
              <ul className="fact-strip">
                <li>
                  <span>01</span>24-hour written market audit
                </li>
                <li>
                  <span>02</span>Month-to-month, no long-term lock-in
                </li>
                <li>
                  <span>03</span>Management fee and ad spend billed separately
                </li>
                <li>
                  <span>04</span>You own the Google and Meta ad accounts
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="section band" id="industries">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Who the work is for</p>
            <h2>Local and B2B businesses that need inquiries of their own.</h2>
            <p>
              Campaigns are built around the work your company actually takes. Rankings
              and a set number of inquiries are not promised.
            </p>
          </div>
          <div className="trade-grid">
            {industries.map((industry, index) => (
              <article className="trade-card" key={industry.id}>
                <p className="trade-index">{String(index + 1).padStart(2, "0")}</p>
                <h3>{industry.name}</h3>
                <p>{industry.summary}</p>
                <ul className="trade-jobs">
                  {industry.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-alt" id="system">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How the async system works</p>
            <h2>Three written steps. No sales call.</h2>
            <p>
              The audit, the terms, and the reporting stay in email so an owner can read
              them when the day allows.
            </p>
          </div>
          <div className="steps-panel">
            <ol className="steps">
              <li className="step">
                <span className="step-num">01</span>
                <div>
                  <h3>Written market audit</h3>
                  <p>
                    Send the business type, the market, and the work you want more of.
                    MetroReach Group reviews the market and emails a written audit within
                    24 hours. No sales call is part of this step.
                  </p>
                </div>
              </li>
              <li className="step">
                <span className="step-num">02</span>
                <div>
                  <h3>Terms confirmed in writing</h3>
                  <p>
                    If the fit is right, the month-to-month management fee is confirmed in
                    writing before launch. Ad spend stays separate and is paid by you to
                    Google and Meta. You own the ad accounts.
                  </p>
                </div>
              </li>
              <li className="step">
                <span className="step-num">03</span>
                <div>
                  <h3>Exclusive inbound inquiries</h3>
                  <p>
                    Campaigns send qualified inquiries to your company. Those inquiries
                    are not shared with competing businesses in your market. Reporting
                    stays in writing.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <BudgetPlanner />
        </div>
      </section>

      <section className="section band-alt" id="written">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Why written updates</p>
            <h2>Built for owners who are with customers all day.</h2>
            <p>No sales calls. No phone tag. Written audits in 24 hours.</p>
          </div>
          <div className="email-grid">
            <article className="email-card">
              <h3>No sales calls</h3>
              <p>
                The first conversation is a written audit, not a discovery call. You can
                read it between appointments, on the road, or at the end of the day.
              </p>
            </article>
            <article className="email-card">
              <h3>No phone tag</h3>
              <p>
                Questions, scope, and next steps stay in email. There is no calendar hold
                and no requirement to be free at a set hour.
              </p>
            </article>
            <article className="email-card">
              <h3>Written audits in 24 hours</h3>
              <p>
                Send the form. The market review comes back by email within 24 hours, with
                the business type and market you named.
              </p>
            </article>
          </div>
          <ul className="fact-strip">
            <li>
              <span>01</span>
              <div>
                <strong>Month-to-month.</strong> Engagements run month to month. There is
                no long-term lock-in.
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Fee and ad spend, separated.</strong> The management fee is billed
                separately from advertising spend. The two are never combined into one
                unclear number.
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Your ad accounts.</strong> You own the Google and Meta ad
                accounts. Access stays with your company.
              </div>
            </li>
            <li>
              <span>04</span>
              <div>
                <strong>Exclusive inquiries.</strong> Inquiries from campaigns we run go
                to your company. They are never shared with competing businesses.
              </div>
            </li>
          </ul>
        </div>
      </section>

      <Pricing />

      <section className="section band-alt" id="guides">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Business guides</p>
            <h2>Latest lead-generation guides.</h2>
            <p>
              Practical notes on ad-account ownership, exclusive inquiries, written
              reporting, and capacity.
            </p>
          </div>
          <div className="guide-preview">
            {previewGuides.map((guide, index) => (
              <article className="guide-preview-card" key={guide.slug}>
                <p className="guide-index">{String(index + 1).padStart(2, "0")}</p>
                <p className="guide-meta">
                  <span className="guide-tag">{guide.tag}</span>
                  <span>{guide.readMinutes} min read</span>
                  <span className="guide-date">{guide.dateLabel}</span>
                </p>
                <h3>
                  <Link href={`/blog/${guide.slug}`}>{guide.title}</Link>
                </h3>
                <p>{guide.description}</p>
              </article>
            ))}
          </div>
          <p className="section-link">
            <Link href="/blog">All guides</Link>
          </p>
        </div>
      </section>

      <section className="section band" id="audit">
        <div className="wrap audit-layout">
          <div>
            <div className="section-head">
              <p className="eyebrow">Written audit request</p>
              <h2>Tell us the business and the market.</h2>
              <p>
                Share the company, the business type, the market, and the work you want
                more of. The written audit comes back by email within 24 hours.
              </p>
            </div>
            <AuditForm />
          </div>
          <aside className="audit-side">
            <p className="eyebrow">Direct email</p>
            <h2>Write when the day is quiet.</h2>
            <p>
              Questions stay in email. There is no call to book and no requirement to be
              free at a set hour.
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <ul className="fact-strip">
              <li>
                <span>01</span>Month-to-month terms
              </li>
              <li>
                <span>02</span>Fee and ad spend billed separately
              </li>
              <li>
                <span>03</span>You own the Google and Meta accounts
              </li>
              <li>
                <span>04</span>Inquiries are never shared with competing businesses
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
