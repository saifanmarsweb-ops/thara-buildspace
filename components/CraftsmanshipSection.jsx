import Image from "next/image";
import Button from "./Button";

export default function CraftsmanshipSection() {
  return (
    <section className="struxora-craft-section" id="craftsmanship" aria-labelledby="craft-title">
      <div className="container">
        <div className="struxora-craft-card">
          <Image
            src="https://framerusercontent.com/images/g5AS5QKLHDowovi7vXIzM8mfOWk.jpg?width=2400&height=1600"
            alt="Architectural interior craftsmanship and detailing"
            fill
            sizes="100vw"
            unoptimized
          />
          <div className="struxora-craft-scrim" />

          <div className="struxora-craft-content">
            <div className="struxora-craft-badge">
              <span className="dot" />
              <span>Thara Build Space Thoughtful Design</span>
            </div>

            <h2 className="struxora-craft-title" id="craft-title">
              Our Vision Deserves More Than a Standard Solution.
            </h2>

            <p className="struxora-craft-text">
              Whether you are planning your dream home, transforming your existing interiors, creating a workplace or exploring a commercial property, we would love to hear your ideas.
            </p>
            <p className="struxora-craft-text">Tell us what you envision. Let's explore the possibilities together.</p>
            <Button href="#contact" variant="outline" className="btn-outline-dark">
              <span>Discuss Your Project</span>
              <span className="btn-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="8 7 17 7 17 16" />
                </svg>
              </span>
            </Button>
            <p className="struxora-craft-text struxora-craft-text-s">Thara Build Space Thoughtful Design. Personal Attention. Spaces Beyond Expectations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
