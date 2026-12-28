"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is the average living room interior design cost in Hyderabad?",
    a: "A standalone turnkey living room typically ranges from ₹ 75,000 – ₹ 1.2L for essential laminate woodwork, ₹ 1.2L – ₹ 2.5L for mid-range BWP/HDHMR finishes with profile lighting, and ₹ 2.5L – ₹ 5L+ for veneer, PU, fluted paneling, and stone accents."
  },
  {
    q: "Are sofas and center tables included in a turnkey woodwork quote?",
    a: "Standard turnkey woodwork packages cover fixed elements such as the TV unit, wall paneling, false ceiling, lighting, and foyer shoe rack. Loose furniture (sofas, lounge chairs, center tables) and soft furnishings (curtains, rugs) can be added separately as a complete furnishing scope."
  },
  {
    q: "Which plywood is best for a living room TV unit and paneling?",
    a: "We recommend IS:710 BWP (Boiling Water Proof) plywood or high-density HDHMR boards paired with branded soft-close hardware (Hettich or Hafele). This prevents warping, moisture damage, and sagging over long spans."
  },
  {
    q: "How long does turnkey living room execution take in a new apartment?",
    a: "Once 3D renders, material finishes, and electrical drawings are finalized, a dedicated living room execution typically takes 3 to 5 weeks — fitting smoothly within a 45-to-60-day full-home schedule."
  },
  {
    q: "Can you design an open-plan living and dining room with Vastu compliance?",
    a: "Yes. We routinely plan open-plan apartments in gated communities using visual zoning (rugs, ceiling coves, consoles) while aligning seating directions, TV walls, and foyer entrances to your Vastu preferences."
  },
  {
    q: "Do you handle gated community approvals and electrical routing?",
    a: "Yes. Our site supervision team coordinates working-hour permissions, lift and floor protection, debris removal, and concealed wiring for TVs, soundbars, Wi-Fi routers, and layered lighting switches."
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a
    }
  }))
};

export default function SpaceFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="sp-faq" aria-labelledby="sp-faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="container sp-faq-grid">
        <div className="sp-faq-left">
          <div className="section-badge">
            <span className="dot" />
            LIVING ROOM FAQ
          </div>
          <h2 id="sp-faq-title" className="sp-section-title">
            Questions <span className="text-gold">Homeowners Ask</span>
          </h2>
          <p className="sp-lead">
            Clear answers on living room budgets, plywood grades, lighting,
            Vastu, and turnkey timelines before you begin.
          </p>
        </div>

        <div className="sp-faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                className={`sp-faq-item${isOpen ? " is-open" : ""}`}
                key={item.q}
              >
                <button
                  type="button"
                  className="sp-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="sp-faq-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && <p className="sp-faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
