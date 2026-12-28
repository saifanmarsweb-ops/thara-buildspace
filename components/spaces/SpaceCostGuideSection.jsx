const tiers = [
  {
    num: "01",
    tier: "Essential",
    price: "₹ 75,000 – ₹ 1.2L",
    summary:
      "Laminate-finish TV unit, standard gypsum false ceiling, warm LED strip lighting, and a compact foyer shoe rack built on commercial-grade plywood."
  },
  {
    num: "02",
    tier: "Comfort / Mid-Range",
    price: "₹ 1.2L – ₹ 2.5L",
    summary:
      "BWP / HDHMR core boards, acrylic or high-grade laminate finishes, architectural profile lighting, custom TV back-paneling, and soft-close Hettich hardware."
  },
  {
    num: "03",
    tier: "Signature / Luxury",
    price: "₹ 2.5L – ₹ 5L+",
    summary:
      "Natural oak or teak veneers, PU paint finishes, fluted wall paneling, marble or stone accents, Hafele hardware, and smart lighting automation."
  }
];

export default function SpaceCostGuideSection() {
  return (
    <section className="sp-cost" aria-labelledby="sp-cost-title">
      <div className="container">
        <div className="sp-cost-header">
          <span className="sp-kicker">03 &mdash; TRANSPARENT PRICING</span>
          <h2 id="sp-cost-title" className="sp-section-title">
            Living Room Interior{" "}
            <span className="text-gold">Cost Guide (2026)</span>
          </h2>
          <p className="sp-cost-sub">
            Estimated turnkey budgets for Hyderabad apartments and villas
            covering fixed woodwork, false ceiling, lighting, and paneling.
          </p>
        </div>

        <div className="sp-cost-cards">
          {tiers.map((item) => (
            <article className="sp-cost-card" key={item.num}>
              <span className="sp-cost-num">{item.num}</span>
              <span className="sp-cost-line" aria-hidden="true" />
              <h3>{item.tier}</h3>
              <p className="sp-cost-price">{item.price}</p>
              <p className="sp-cost-desc">{item.summary}</p>
            </article>
          ))}
        </div>

        <p className="sp-cost-note">
          Note: Estimates cover fixed woodwork and ceiling execution (excluding
          GST and loose furniture such as sofas, rugs, and center tables, which
          are quoted separately if requested).
        </p>
      </div>
    </section>
  );
}
