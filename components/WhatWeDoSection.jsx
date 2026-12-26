import Image from "next/image";
import Button from "./Button";

const standards = [
  {
    number: "01",
    title: "Transparent Process",
    desc: "Clear budgets, honest material specifications, and weekly milestone updates at every stage."
  },
  {
    number: "02",
    title: "Architectural Precision",
    desc: "Every joint, lighting cove, and proportion is engineered to look effortless and age gracefully."
  },
  {
    number: "03",
    title: "Sustainable Materials",
    desc: "Responsibly sourced timber, natural stone, and low-VOC finishes crafted for healthy living."
  }
];

export default function WhatWeDoSection() {
  return (
    <section
      className="whatwedo-section"
      id="what-we-do"
      aria-labelledby="whatwedo-title"
    >
      <div className="container">
        <div className="whatwedo-grid">
          <div className="whatwedo-media">
            <div className="whatwedo-img-main">
              <Image
                src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80"
                alt="Bright architectural living space with bespoke finishes"
                width={900}
                height={1020}
                unoptimized
              />
            </div>

            <div className="whatwedo-img-float">
              <Image
                src="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=560&q=80"
                alt="Refined interior texture and furniture detail"
                width={560}
                height={420}
                unoptimized
              />
            </div>

            <div className="whatwedo-metric-card">
              <strong>100%</strong>
              <span>Commitment to Quality &amp; Integrity</span>
            </div>
          </div>

          <div className="whatwedo-content">
            <div className="section-badge">
              <span className="dot" />
              WHAT WE DO
            </div>

            <h2 className="whatwedo-title" id="whatwedo-title">
              We conduct all business with{" "}
              <span className="text-gold">the highest standards</span>
            </h2>

            <p className="whatwedo-lead">
              At Thara Buildspace, excellence is not an afterthought — it is the
              foundation of every consultation, blueprint, and finished room we
              deliver.
            </p>

            <div className="whatwedo-pillars">
              {standards.map((item) => (
                <div className="whatwedo-pillar" key={item.number}>
                  <span className="pillar-num">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="whatwedo-actions">
              <Button href="#expertise" variant="outline" className="btn-outline-dark">
                <span>Discover Our Standards</span>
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
        </div>
      </div>
    </section>
  );
}
