import Image from "next/image";
import Button from "./Button";

const marqueeItems = [
  "Architecture",
  "Interior Design",
  "Commercial Space Consulting",
  "Space Planning & Management",
  "Turnkey Execution",
  "Renovation",
  "Property Advisory"
];

export default function Banner() {
  return (
    <section className="hero-banner" id="home" aria-labelledby="hero-title">
      <img
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=80"
        alt="Luxury contemporary interior living space"
        className="hero-bg-img"
        width={1920}
        height={1080}
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-overlay" />
      <div className="hero-watermark" aria-hidden="true">
        Interior
      </div>

      <div className="container hero-container">
        <div className="hero-main">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="dot" />
              FAST AND RELIABLE
            </div>

            <h1 className="hero-title" id="hero-title">
              More Than Spaces. <br />We Create <span className="text-gold">Experiences <br />That Stay With You</span>
            </h1>
          </div>

          <article className="hero-card">
            <div className="hero-card-thumb">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
                alt="Curated modern interior space"
                width={600}
                height={450}
                unoptimized
              />
            </div>
            <div className="hero-card-body">
              <h2>Project Excellence</h2>
              <p>We create timeless and sustainable architectural designs</p>
              <a href="#spaces" className="card-link">
                Explore Our Services
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </article>
        </div>

        <div className="hero-bottom">
          <div className="hero-bottom-left">
            <p className="hero-subtext">
              Designing Spaces That Inspire. Building Relationships That Last.
            </p>

            <div className="hero-marquee" aria-label="Services overview">
              <div className="hero-marquee-track">
                <ul className="hero-marquee-group">
                  {marqueeItems.map((item) => (
                    <li key={`a-${item}`}>
                      <span>{item}</span>
                      <span className="hero-marquee-sep" aria-hidden="true">|</span>
                    </li>
                  ))}
                </ul>
                <ul className="hero-marquee-group" aria-hidden="true">
                  {marqueeItems.map((item) => (
                    <li key={`b-${item}`}>
                      <span>{item}</span>
                      <span className="hero-marquee-sep">|</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Button href="#contact" variant="outline">
            <span>Discuss Your Project</span>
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
    </section>
  );
}
