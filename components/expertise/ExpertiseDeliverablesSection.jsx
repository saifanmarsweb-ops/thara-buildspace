const ledger = [
  {
    num: "01",
    name: "Concept & Space Planning",
    scope:
      "Bare-shell layout options, zoning, daylight study, Vastu alignment & mood direction.",
    rate: "₹ 75 – ₹ 120",
    unit: "per sq. ft.",
    featured: false
  },
  {
    num: "02",
    name: "Design & GFC Working Drawings",
    scope:
      "3D views, Good-For-Construction CAD sets, RCP lighting, MEP layouts & line-item BOQ.",
    rate: "₹ 150 – ₹ 280",
    unit: "per sq. ft.",
    featured: false
  },
  {
    num: "03",
    name: "Full Turnkey Architectural Build",
    scope:
      "Complete design, procurement, civil work, bespoke millwork, supervision & handover.",
    rate: "₹ 1,800 – ₹ 3,200+",
    unit: "per sq. ft.",
    featured: true
  }
];

export default function ExpertiseDeliverablesSection() {
  return (
    <section className="ex-fees" aria-labelledby="ex-fees-title">
      <div className="container">
        <div className="ex-fees-head">
          <div>
            <span className="ex-kicker">02 &mdash; ENGAGEMENT MODELS</span>
            <h2 id="ex-fees-title" className="ex-section-title">
              Architectural Scope &amp;{" "}
              <span className="text-gold">Fee Guide (2026)</span>
            </h2>
          </div>
          <p className="ex-lead">
            Indicative rates per sq. ft. of carpet area (excluding GST) across
            Hyderabad and Telangana.
          </p>
        </div>

        <div className="ex-ledger">
          {ledger.map((row) => (
            <a
              href="/contact"
              key={row.num}
              className={`ex-ledger-row${row.featured ? " is-featured" : ""}`}
            >
              <span className="ex-ledger-num">{row.num}</span>
              <div className="ex-ledger-title">
                <h3>{row.name}</h3>
                {row.featured && <span className="ex-ledger-tag">Most Popular</span>}
              </div>
              <p className="ex-ledger-scope">{row.scope}</p>
              <div className="ex-ledger-price">
                <strong>{row.rate}</strong>
                <span>{row.unit}</span>
              </div>
              <span className="ex-ledger-arrow" aria-hidden="true">
                &#8599;
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
