"use client";

import { useState } from "react";
import Image from "next/image";

const checklistSteps = [
  {
    id: "01",
    title: "On-Site Audit & Vastu",
    desc: "Exact measurements, electrical mapping, natural daylight checks, and Vastu alignment across foyer, living, and dining zones.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    alt: "Open architectural living and dining plan audit"
  },
  {
    id: "02",
    title: "3D Mood & Lighting Plan",
    desc: "Photorealistic renders, laminate/veneer boards, profile-light layouts, and a line-item BOQ so every rupee is clear before work starts.",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80",
    alt: "Photorealistic living room mood and lighting concept"
  },
  {
    id: "03",
    title: "Factory & Site Execution",
    desc: "Precision millwork fabrication, gated-community approvals, floor protection, concealed wiring, and supervised on-site installation.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    alt: "Supervised residential interior execution on site"
  },
  {
    id: "04",
    title: "Styling & 3–5 Week Handover",
    desc: "Final 40-point quality inspection, deep cleaning, furniture placement, drapery, and lighting checks — ready to welcome you home.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    alt: "Completed turnkey living room handover"
  }
];

export default function SpaceTurnkeySection() {
  const [active, setActive] = useState(0);
  const current = checklistSteps[active];

  return (
    <section
      className="antra-services-section"
      aria-labelledby="sp-turnkey-title"
    >
      <div className="container">
        <div className="antra-services-header">
          <div>
            <div className="section-badge">
              <span className="dot" />
              TURNKEY CHECKLIST
            </div>
            <h2 className="sp-section-title" id="sp-turnkey-title">
              From Brief to <span className="text-gold">Handover</span>
            </h2>
          </div>

          <p className="antra-services-intro">
            A typical turnkey living room is completed in{" "}
            <strong>3 to 5 weeks</strong> once 3D drawings are approved — with
            society permissions, wiring, and supervision handled end-to-end.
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

          <div
            className="antra-services-list"
            role="tablist"
            aria-label="Turnkey living room checklist"
          >
            {checklistSteps.map((item, idx) => {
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
      </div>
    </section>
  );
}
