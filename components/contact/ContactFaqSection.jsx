"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How does the initial consultation work?",
    a: "After you submit the form or call us, we schedule a relaxed 45-minute discovery call or studio visit to understand your layout, style preferences, timeline, and budget range — completely free of charge."
  },
  {
    q: "Do you handle both design and turnkey execution?",
    a: "Yes. We provide complete end-to-end services including spatial planning, 3D visualization, material curation, custom joinery, electrical and lighting execution, site supervision, and final styling."
  },
  {
    q: "How long does a typical interior project take?",
    a: "A standard 2–3 BHK residence typically takes 10 to 14 weeks from approved drawings to handover, depending on customization, civil work, and bespoke furniture lead times."
  },
  {
    q: "What is the minimum project budget you work with?",
    a: "Our turnkey residential projects usually start from ₹ 8 Lakhs, while design-only and 3D consultation packages can be tailored based on your carpet area and scope."
  }
];

export default function ContactFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="ct-faq" aria-labelledby="ct-faq-title">
      <div className="container ct-faq-grid">
        <div className="ct-faq-left">
          <div className="section-badge">
            <span className="dot" />
            COMMON QUESTIONS
          </div>
          <h2 id="ct-faq-title" className="ct-section-title">
            Before We <span className="text-gold">Begin</span>
          </h2>
          <p className="ct-lead">
            Quick answers to what homeowners and business founders usually ask
            before starting a project with us.
          </p>
        </div>

        <div className="ct-faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                className={`ct-faq-item${isOpen ? " is-open" : ""}`}
                key={item.q}
              >
                <button
                  type="button"
                  className="ct-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="ct-faq-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && <p className="ct-faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
