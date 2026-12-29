import Image from "next/image";
import Button from "../Button";

const pillars = [
  {
    num: "01",
    title: "Spatial Zoning & Flow",
    desc: "Walls, openings, and room proportions structured around clear movement and effortless sightlines."
  },
  {
    num: "02",
    title: "Millwork & Structural Detail",
    desc: "Flush doors, shadow-gap skirting, staircases, and built-in joinery engineered to the millimeter."
  },
  {
    num: "03",
    title: "Integrated MEP Planning",
    desc: "Ceilings, lighting coves, HVAC grilles, plumbing, and wiring resolved on CAD before site work starts."
  }
];

export default function ExpertiseOverviewSection() {
  return (
    <section className="ex-overview" aria-labelledby="ex-overview-title">
      <div className="container">
        <div className="ex-ov-top">
          <div className="ex-ov-heading">
            <div className="section-badge">
              <span className="dot" />
              EXPERTISE 01 &mdash; INTERIOR ARCHITECTURE
            </div>
            <h2 id="ex-overview-title" className="ex-section-title">
              Structuring Spaces{" "}
              <span className="text-gold">From the Inside Out</span>
            </h2>
          </div>

          <div className="ex-ov-copy">
            <p className="ex-lead">
              Interior architecture goes beyond surface styling. We work at the
              intersection of structure and living &mdash; shaping volume,
              daylight, technical lines, and custom millwork into calm, enduring
              environments.
            </p>
            <Button href="/contact" variant="outline" className="btn-outline-dark">
              <span>Start a Consultation</span>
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
        </div>

        <div className="ex-ov-banner">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=86"
            alt="Double-height interior architecture with natural daylight"
            fill
            sizes="100vw"
            unoptimized
          />
          <div className="ex-ov-banner-scrim" />
          <div className="ex-ov-banner-stats">
            <div>
              <strong>12+</strong>
              <span>Years Practice</span>
            </div>
            <div>
              <strong>260+</strong>
              <span>Spaces Delivered</span>
            </div>
            <div>
              <strong>GFC</strong>
              <span>CAD Ready Sets</span>
            </div>
          </div>
        </div>

        <div className="ex-ov-pillars">
          {pillars.map((item) => (
            <div className="ex-ov-pillar" key={item.num}>
              <span className="ex-ov-pnum">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
