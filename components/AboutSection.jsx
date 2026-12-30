import Image from "next/image";
import Button from "./Button";

export default function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-bg-wireframe" aria-hidden="true">
        <svg viewBox="0 0 760 420" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40 380L360 120L720 380" stroke="#C9A452" strokeWidth="1.2" />
          <path d="M120 380V220L360 60L620 220V380" stroke="#C9A452" strokeWidth="1" />
          <line x1="20" y1="310" x2="740" y2="310" stroke="#C9A452" strokeWidth="0.9" strokeDasharray="6 6" />
          <line x1="360" y1="40" x2="360" y2="410" stroke="#C9A452" strokeWidth="0.9" />
          <rect x="250" y="210" width="220" height="170" stroke="#C9A452" strokeWidth="1" />
          <rect x="470" y="250" width="140" height="130" stroke="#C9A452" strokeWidth="1" />
        </svg>
      </div>

      <div className="container about-container">
        <div className="about-grid">
          <div className="about-left">
            <div className="about-badge-wrap">
              <svg className="drafting-lines" viewBox="0 0 340 120" fill="none" aria-hidden="true">
                <line x1="0" y1="24" x2="260" y2="24" stroke="#E2DAC8" strokeWidth="1" />
                <line x1="38" y1="0" x2="38" y2="110" stroke="#E2DAC8" strokeWidth="1" />
                <line x1="12" y1="100" x2="220" y2="12" stroke="#C9A452" strokeWidth="1" strokeOpacity="0.45" />
              </svg>
              <div className="section-badge">
                <span className="dot" />
                STARTED IN 2014
              </div>
            </div>

            <div className="about-experience">
              <strong>26</strong>
              <span>
                Years of
                <br />
                experience
              </span>
            </div>

            <div className="about-image-left">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80"
                alt="Curated living room with warm leather sofa"
                width={700}
                height={525}
                unoptimized
              />
            </div>
          </div>

          <div className="about-right">
            <h2 className="about-title" id="about-title">
              Every Great Space
              <span className="text-gold">
                <br />
                Begins With a Dream.
              </span>
              <br />
              <span className="text-gold">We Make</span>
              <br />
              It Come Alive.
            </h2>

            <div className="about-content-row">
              <div className="about-text">
                <div className="about-desc about-text-flex">
                  <p>A home is more than walls and rooms. A workplace is more than desks and cabins. A property is more than an investment.</p>
                  <p>At Thara BuildSpace, we bring together creativity, technical understanding and thoughtful planning to transform your vision into meaningful spaces.</p>
                  <p>From designing dream homes and sophisticated interiors to transforming commercial spaces and exploring property development opportunities, we help turn ideas into reality.</p>
                  <p>
                    <i>We do not simply deliver what is expected. We strive to create something that makes you say, "This is even better than I imagined!"</i>
                  </p>
                </div>

                <Button href="#philosophy" variant="outline" className="btn-outline-dark">
                  <span>More About Us</span>
                  <span className="btn-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="8 7 17 7 17 16" />
                    </svg>
                  </span>
                </Button>
              </div>

              <div className="about-image-right">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80"
                  alt="Modern double-height interior architecture"
                  width={700}
                  height={525}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
