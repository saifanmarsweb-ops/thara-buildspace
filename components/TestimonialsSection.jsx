"use client";

import { useState } from "react";

const testimonials = [
  {
    initials: "R",
    quote:
      "Their professionalism, creativity and commitment to quality exceeded every expectation. Every detail was thoughtfully planned, and the final outcome perfectly reflected our vision.",
    author: "Rasheed",
    role: "Founder, Ejyle Technologies · Bengaluru"
  },
  {
    initials: "W",
    quote:
      "Their ability to understand our business requirements and translate them into an inspiring workplace was exceptional.",
    author: "Wakefit",
    role: "Whitefield, Bengaluru"
  },
  {
    initials: "N",
    quote:
      "Their transparency, professionalism and attention to detail gave us complete confidence throughout the project. They created a place where our family truly belongs.",
    author: "Nagesh",
    role: "Residential Client · Bengaluru"
  },
  {
    initials: "C",
    quote:
      "Their commercial space consulting helped us identify the right office location before designing an environment that reflected our brand.",
    author: "Commercial Client",
    role: "Bengaluru"
  },
  {
    initials: "S",
    quote:
      "Every finish, fixture and recommendation reflected genuine care and expertise. We would happily recommend Thara BuildSpace for quality-focused interior design.",
    author: "Surabhi",
    role: "Villa Owner · Sarjapur Road"
  }
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const handlePrev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const handleNext = () =>
    setActive((prev) => (prev + 1) % testimonials.length);

  return (
    <section
      className="tb-testimonials-section"
      id="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <div className="tb-test-layout">
          {/* Left Editorial Summary & Controls */}
          <div className="tb-test-left">
            <div className="section-badge">
              <span className="dot" />
              CLIENT TESTIMONIALS
            </div>

            <h2 className="tb-testimonials-title" id="testimonials-title">
              Trusted by clients.
              <br />
              <span className="text-gold">Inspired by their stories.</span>
            </h2>

            <p className="tb-testimonials-intro">
              Our greatest achievement is seeing clients happy with the spaces
              we create.
            </p>

            <div className="tb-test-rating">
              <span className="tb-test-score">5.0</span>
              <div className="tb-test-score-meta">
                <span className="tb-testimonial-stars" aria-label="5 out of 5 stars">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </span>
                <small>Client-rated excellence</small>
              </div>
            </div>

            <div className="tb-test-controls">
              <button
                type="button"
                className="services-nav-btn"
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                className="services-nav-btn"
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
              <span className="tb-test-counter">
                <strong>{String(active + 1).padStart(2, "0")}</strong> /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right Spotlight Quote Card */}
          <div className="tb-test-spotlight">
            <span className="tb-test-qmark" aria-hidden="true">
              &ldquo;
            </span>

            <article className="tb-test-active" key={active}>
              <blockquote className="tb-test-quote">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="tb-test-author-row">
                <span className="tb-test-avatar" aria-hidden="true">
                  {current.initials}
                </span>
                <cite className="tb-test-author-meta">
                  <strong>{current.author}</strong>
                  <span>{current.role}</span>
                </cite>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Client Selector Bar */}
        <div
          className="tb-test-tabs"
          role="tablist"
          aria-label="Select client testimonial"
        >
          {testimonials.map((item, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={`${item.author}-${idx}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`tb-test-tab${isSelected ? " is-active" : ""}`}
                onClick={() => setActive(idx)}
              >
                <span className="tb-test-tab-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
