"use client";

import { useState } from "react";
import Image from "next/image";

const serviceTabs = [
  {
    id: "01",
    title: "Architectural Planning",
    desc: "We analyze spatial flow, natural daylight, and structural harmony to lay a smart, future-proof foundation for every interior.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    alt: "Open architectural living room plan"
  },
  {
    id: "02",
    title: "3D Visualization",
    desc: "Photorealistic renders and tactile material boards let you walk through every texture, shadow, and proportion before execution begins.",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80",
    alt: "Detailed interior design concept"
  },
  {
    id: "03",
    title: "Interior Styling & Furnishings",
    desc: "From custom millwork to curated statement furniture, lighting, and textiles, every layer feels intentional and lived-in.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    alt: "Curated luxury interior styling"
  },
  {
    id: "04",
    title: "Turnkey Project Execution",
    desc: "Dedicated site supervision, artisan coordination, and transparent timelines ensure seamless delivery from sketch to handover.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
    alt: "Finished modern luxury residence"
  }
];

export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const current = serviceTabs[active];

  return (
    <section
      className="antra-services-section"
      id="services"
      aria-labelledby="antra-services-title"
    >
      <div className="container">
        <div className="antra-services-header">
          <div>
            <div className="section-badge">
              <span className="dot" />
              OUR PROCESS &amp; APPROACH
            </div>
            <h2 className="section-heading" id="antra-services-title">
              Explore Our <span className="text-gold">Comprehensive</span>
              <br />
              Interior Solutions
            </h2>
          </div>

          <p className="antra-services-intro">
            Every space tells a story. Our integrated design-to-build workflow
            turns ideas into refined architectural interiors with clarity and
            precision.
          </p>
        </div>

        <div className="antra-services-grid">
          <div className="antra-services-preview">
            <div className="antra-preview-frame">
              <Image
                key={current.id}
                src={current.image}
                alt={current.alt}
                width={900}
                height={680}
                unoptimized
              />
              <div className="antra-preview-caption">
                <span className="antra-preview-num">{current.id}</span>
                <p>{current.title}</p>
              </div>
            </div>
          </div>

          <div className="antra-services-list" role="tablist" aria-label="Interior solutions">
            {serviceTabs.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`antra-service-row${isActive ? " active" : ""}`}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  <span className="antra-row-num">{item.id}</span>
                  <span className="antra-row-content">
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </span>
                  <span className="antra-row-arrow" aria-hidden="true">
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
                </button>
              );
            })}
          </div>
        </div>

        <div className="antra-stats-strip">
          {[
            { value: "260+", label: "Successful Projects Delivered" },
            { value: "12+", label: "Years of Design Excellence" },
            { value: "98%", label: "Client Satisfaction Rate" },
            { value: "35+", label: "Master Craftsmen & Architects" }
          ].map((stat) => (
            <div className="antra-stat-item" key={stat.label}>
              <span className="antra-stat-value">{stat.value}</span>
              <span className="antra-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
