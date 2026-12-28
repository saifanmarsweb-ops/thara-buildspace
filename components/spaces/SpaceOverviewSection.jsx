import Image from "next/image";
import Button from "../Button";

const highlights = [
  {
    num: "01",
    title: "Spatial Flow & Daylight",
    desc: "Layouts engineered around natural light, clear circulation, and effortless conversation zones."
  },
  {
    num: "02",
    title: "Bespoke Seating & Millwork",
    desc: "Custom-proportioned sofas, media consoles, fluted wall panels, and built-in display shelving."
  },
  {
    num: "03",
    title: "Layered Lighting & Texture",
    desc: "Warm cove glow, sculptural pendants, natural stone, oak veneers, and tactile drapery."
  }
];

export default function SpaceOverviewSection() {
  return (
    <section className="sp-overview" aria-labelledby="sp-overview-title">
      <div className="container sp-overview-grid">
        <div className="sp-overview-left">
          <div className="section-badge">
            <span className="dot" />
            SPACE 01 &mdash; LIVING ROOM
          </div>

          <h2 id="sp-overview-title" className="sp-section-title">
            Designed for <span className="text-gold">Warmth &amp; Gathering</span>
          </h2>

          <p className="sp-lead">
            The living room sets the tone for the entire home. We balance clean
            architectural lines with inviting textures so the space feels just
            as calm on a quiet morning as it does hosting family and friends.
          </p>

          <div className="sp-highlights">
            {highlights.map((item) => (
              <div className="sp-highlight-row" key={item.num}>
                <span className="sp-hl-num">{item.num}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="sp-overview-cta">
            <Button href="/contact" variant="outline" className="btn-outline-dark">
              <span>Plan Your Living Room</span>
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

        <div className="sp-overview-media">
          <div className="sp-overview-main-img">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
              alt="Contemporary warm living room designed by Thara Buildspace"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              unoptimized
            />
          </div>
          <div className="sp-overview-inset-img">
            <Image
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=84"
              alt="Curated living room lounge corner"
              fill
              sizes="(max-width: 1024px) 60vw, 24vw"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
