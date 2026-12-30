import Image from "next/image";
import Button from "./Button";

export default function Banner() {
  return (
    <section className="hero-banner" id="home" aria-labelledby="hero-title">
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
              More Than Spaces. We Create <span className="text-gold">Experiences That Stay With You</span>
              <span className="text-gold"> Designing Spaces</span> That Inspire. Building Relationships That Last.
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
              <h3>Project Excellence</h3>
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
          <p className="hero-subtext">
            Architecture | Interior Design | Commercial Space Consulting | Space Planning & Management | Turnkey Execution | Renovation | Property Advisory
          </p>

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
