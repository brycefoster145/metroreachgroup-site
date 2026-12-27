import { monthlyPackages, oneTimeServices, type PricingOffer } from "@/lib/pricing";

function PriceCard({ offer }: { offer: PricingOffer }) {
  return (
    <article className="price-card">
      <h3>{offer.name}</h3>
      <p className="price-amount">
        {offer.price}
        {offer.cadence ? <span>{offer.cadence}</span> : null}
      </p>
      <p>{offer.summary}</p>
      <ul>
        {offer.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
      <a
        className="button"
        href={offer.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {offer.checkoutLabel}
      </a>
    </article>
  );
}

export function Pricing() {
  return (
    <section className="section band" id="pricing">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Services and pricing</p>
          <h2>Listed prices. Direct Stripe checkout.</h2>
          <p>
            One-time services and monthly packages for local service and B2B
            businesses. Pick a listed service and check out on Stripe. If you want a
            recommendation first, request the written market audit. Ad spend, when ads
            are involved, is billed separately by the ad platform.
          </p>
        </div>
        <div className="price-group">
          <h3>One-Time Services (5)</h3>
          <div className="price-grid">
            {oneTimeServices.map((offer) => (
              <PriceCard key={offer.href} offer={offer} />
            ))}
          </div>
        </div>
        <div className="price-group">
          <h3>Monthly Packages (6)</h3>
          <div className="price-grid">
            {monthlyPackages.map((offer) => (
              <PriceCard key={offer.href} offer={offer} />
            ))}
          </div>
        </div>
        <p className="price-note">
          Monthly packages run month to month. Rankings and a set number of inquiries
          are not promised.
        </p>
      </div>
    </section>
  );
}
