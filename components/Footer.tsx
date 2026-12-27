import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="brand-name">{site.name}</p>
          <h2>Nationwide local and B2B lead generation</h2>
          <p>
            Search and paid media for local service and B2B businesses. You own
            the ad accounts.
          </p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            Client support:{" "}
            <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
          </p>
          <p>
            Billing: <a href={`mailto:${site.billingEmail}`}>{site.billingEmail}</a>
          </p>
        </div>
        <div>
          <h2>Pages</h2>
          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/#industries">Industries</Link>
            <Link href="/#planner">Budget planner</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/blog">Business guides</Link>
            <Link href="/#audit">Written audit</Link>
          </div>
        </div>
        <div>
          <h2>Terms</h2>
          <p>
            Month-to-month. Management fee and ad spend billed separately.
            Exclusive inbound inquiries.
          </p>
          <p>
            {site.locality}. Serving local and B2B businesses nationwide.
          </p>
        </div>
      </div>
      <div className="wrap footer-end">
        <p className="legal">
          © 2026 {site.legalName}. No sales calls. Written audits in 24 hours.
        </p>
      </div>
    </footer>
  );
}
