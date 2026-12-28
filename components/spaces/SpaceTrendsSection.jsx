import Button from "../Button";

const trends = [
  {
    num: "01",
    title: "Warm Minimalism",
    desc: "Creamy whites, sandy taupes, warm beiges, and subtle terracotta undertones replace cold greys — creating calm, sunlit Indian living rooms."
  },
  {
    num: "02",
    title: "Curved & Organic Forms",
    desc: "Rounded sofas, sculptural coffee tables, and arched wall niches soften rigid corners and improve natural circulation across open layouts."
  },
  {
    num: "03",
    title: "Open-Plan Zoning & Vastu",
    desc: "Fluid living and dining spaces visually defined by area rugs and ceiling planes, aligned harmoniously with Vastu seating and TV placement."
  },
  {
    num: "04",
    title: "Concealed Wiring & Smart Points",
    desc: "Pre-planned hidden conduits for TVs, soundbars, Wi-Fi routers, air purifiers, floor lamps, and voice-controlled lighting switches."
  }
];

export default function SpaceTrendsSection() {
  return (
    <section
      className="struxora-expertise-section"
      aria-labelledby="sp-trends-title"
    >
      <div className="container">
        <div className="struxora-expertise-layout">
          <div className="struxora-expertise-left">
            <div className="struxora-eyebrow">
              <span className="dot" />
              <span>2026 Design Direction</span>
            </div>

            <h2 className="sp-section-title" id="sp-trends-title">
              Trends &amp; Lighting{" "}
              <span className="text-gold">That Last</span>
            </h2>

            <p className="struxora-desc">
              Timeless principles tailored to modern Indian apartments and
              villas — balancing visual serenity, climate resilience, and daily
              practicality.
            </p>

            <Button href="/contact" variant="outline" className="btn-outline-dark">
              <span>Book a Design Call</span>
              <span className="btn-arrow">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="8 7 17 7 17 16" />
                </svg>
              </span>
            </Button>
          </div>

          <div className="struxora-expertise-list">
            {trends.map((item) => (
              <article className="struxora-expertise-row" key={item.num}>
                <span className="struxora-exp-num">{item.num}</span>
                <div className="struxora-exp-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className="struxora-exp-arrow" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="8 7 17 7 17 16" />
                  </svg>
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
