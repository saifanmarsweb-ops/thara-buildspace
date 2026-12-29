"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What is the difference between interior architecture and interior design?",
    a: "Interior architecture focuses on the structural and technical shell of a space — layout changes, partitions, staircases, ceilings, MEP routing, daylight, and built-in millwork — while interior design completes the experience through finishes, furniture, lighting fixtures, and styling. Thara Buildspace unites both disciplines under one roof."
  },
  {
    q: "What are GFC (Good-For-Construction) drawings?",
    a: "GFC drawings are detailed, dimensioned technical CAD sheets issued directly to site contractors. They cover masonry/partition layouts, electrical & plumbing points, reflected ceiling plans (RCP), flooring patterns, wall elevations, and custom joinery sections so execution stays accurate and cost-controlled."
  },
  {
    q: "How much does interior architecture cost per sq. ft. in Hyderabad?",
    a: "Concept & space planning typically ranges from ₹ 75 – ₹ 120 per sq. ft., full design with GFC working drawings ranges from ₹ 150 – ₹ 280 per sq. ft., and turnkey architectural execution starts from ₹ 1,800 – ₹ 3,200+ per sq. ft. of carpet area depending on materials and structural scope."
  },
  {
    q: "Can you remove or shift non-load-bearing walls inside an apartment?",
    a: "Yes, non-load-bearing internal partitions can often be modified subject to your apartment association's guidelines and structural verification. We coordinate engineering checks and society approval drawings before any demolition begins."
  },
  {
    q: "Do you work on bare-shell commercial spaces and villas as well?",
    a: "Yes. We provide interior architecture for luxury apartments, independent villas, boutique offices, clinics, cafés, and retail showrooms — including complete MEP planning and custom architectural lighting."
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

export default function ExpertiseFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="ex-faq" aria-labelledby="ex-faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="container ex-faq-grid">
        <div className="ex-faq-left">
          <div className="section-badge">
            <span className="dot" />
            ARCHITECTURAL FAQ
          </div>
          <h2 id="ex-faq-title" className="ex-section-title">
            Common <span className="text-gold">Questions</span>
          </h2>
          <p className="ex-lead">
            Straightforward answers on scope, GFC drawings, structural changes,
            and per-square-foot fees before we start.
          </p>
        </div>

        <div className="ex-faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                className={`ex-faq-item${isOpen ? " is-open" : ""}`}
                key={item.q}
              >
                <button
                  type="button"
                  className="ex-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="ex-faq-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && <p className="ex-faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
