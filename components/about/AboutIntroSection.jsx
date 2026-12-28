import Image from "next/image";
import Button from "../Button";

export default function AboutIntroSection() {
  return (
    <section className="ab2-intro" aria-labelledby="ab2-intro-title">
      <div className="ab2-intro-watermark" aria-hidden="true">
        <svg viewBox="0 0 600 400" fill="none">
          <path d="M20 380 L180 60 L340 240 L520 40 L580 380" stroke="#c9a452" strokeWidth="1" />
          <line x1="20" y1="280" x2="580" y2="280" stroke="#c9a452" strokeWidth="0.8" />
          <line x1="180" y1="60" x2="180" y2="380" stroke="#c9a452" strokeWidth="0.8" />
          <rect x="240" y="180" width="160" height="200" stroke="#c9a452" strokeWidth="0.9" />
        </svg>
      </div>

      <div className="container ab2-intro-grid">
        <div className="ab2-intro-left">
          <div className="section-badge">
            <span className="dot" />
            STARTED IN 2014
          </div>

          <h2 id="ab2-intro-title" className="ab2-intro-title">
            We Shape <span className="text-gold">Interior Designs,</span>{" "}
            <span className="text-gold">Crafting Timeless</span> And Inspiring
            Spaces
          </h2>

          <div className="ab2-intro-bottom-row">
            <div className="ab2-exp-block">
              <span className="ab2-exp-num">12</span>
              <span className="ab2-exp-label">
                Years of
                <br />
                experience
              </span>
            </div>

            <div className="ab2-intro-small-img">
              <Image
                src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=84"
                alt="Modern luxury dining room interior"
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                unoptimized
              />
            </div>
          </div>
        </div>

        <div className="ab2-intro-right">
          <div className="ab2-intro-tall-img">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=84"
              alt="Double-height architectural residence interior"
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              unoptimized
            />
          </div>

          <p className="ab2-intro-desc">
            We believe that every space has the power to inspire, and that great
            design brings that inspiration to life. Our mission is to craft
            environments that stir creativity, evoke emotion, and reflect the
            essence of those who inhabit them.
          </p>

          <Button
            href="#ab2-philosophy"
            variant="outline"
            className="btn-outline-dark"
          >
            <span>More About Us</span>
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
