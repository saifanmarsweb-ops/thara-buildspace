"use client";

import { useState } from "react";

const faqGroups = [
  {
    id: "architecture",
    label: "Architecture & Building Design",
    items: [
      {
        q: "What types of buildings does Thara BuildSpace design?",
        a: "We provide architectural design solutions for independent houses, villas, apartments, commercial buildings and institutional spaces, considering functionality, aesthetics, site conditions and client requirements."
      },
      {
        q: "Can you design a house based on my plot size and budget?",
        a: "Yes. We customise house planning and architectural design around plot dimensions, budget, lifestyle, family requirements and preferred architectural style."
      },
      {
        q: "Do you provide floor plans, elevations and 3D house designs?",
        a: "Depending on the project scope, we provide architectural floor plans, building elevations, space layouts and 3D visualisations."
      },
      {
        q: "Can you modify an existing building plan?",
        a: "Yes. We review existing plans and suggest layout modifications and design enhancements, subject to technical feasibility."
      },
      {
        q: "Do you coordinate with structural engineers and technical consultants?",
        a: "Yes. We coordinate with qualified structural engineers and other technical consultants wherever required."
      }
    ]
  },
  {
    id: "residential",
    label: "Residential Interior Design",
    items: [
      {
        q: "Do you provide complete home interior design in Bengaluru?",
        a: "Yes. We offer residential interior design for apartments, independent houses and villas, including living rooms, bedrooms, kitchens and dining areas."
      },
      {
        q: "Do you design modular kitchens, wardrobes and storage?",
        a: "Yes. We design customised kitchens, wardrobes and storage based on available space, functionality, material preferences and budget."
      },
      {
        q: "Can you design interiors for small apartments?",
        a: "Absolutely. We explore efficient layouts, smart storage, multifunctional furniture and practical ideas to make the most of available space."
      },
      {
        q: "Do you provide luxury home interior design?",
        a: "Yes. We create premium interior design concepts tailored to your lifestyle, aesthetic preferences, material choices and budget."
      },
      {
        q: "How much does home interior design cost in Bengaluru?",
        a: "Costs depend on property size, design complexity, materials, finishes and execution requirements. We provide a customised quotation after understanding the scope."
      }
    ]
  },
  {
    id: "commercial",
    label: "Commercial Interior Design",
    items: [
      {
        q: "Do you design corporate and IT offices?",
        a: "Yes. We design offices and workplaces, including workstations, cabins, meeting rooms, reception areas and collaborative spaces."
      },
      {
        q: "Do you design retail shops and showrooms?",
        a: "Yes. We plan retail interiors to support customer experience, product visibility, functionality and efficient space use."
      },
      {
        q: "Can you design restaurants, cafés and hospitality spaces?",
        a: "Yes. We plan hospitality interiors with a focus on customer experience, efficient layouts, ambience and operational functionality."
      },
      {
        q: "Do you renovate offices and commercial interiors?",
        a: "Yes. We undertake commercial interior redesign and renovation for offices, retail outlets, showrooms and other business spaces."
      }
    ]
  },
  {
    id: "consulting",
    label: "Commercial Space Consulting",
    items: [
      {
        q: "Can you help identify a suitable commercial office space?",
        a: "Yes. We help evaluate potential spaces based on location, accessibility, area, budget, infrastructure and business requirements."
      },
      {
        q: "Can you help select a location for my retail business?",
        a: "We provide preliminary location assessment based on visibility, accessibility, customer movement and suitability for the proposed business."
      },
      {
        q: "Can you assess whether a commercial property suits my business?",
        a: "We assess layout, infrastructure, space availability, accessibility and potential fit-out requirements."
      },
      {
        q: "Can you plan interiors before I finalise a rental or purchased property?",
        a: "Yes. We can provide preliminary space planning, layout suggestions and fit-out inputs before you finalise the property."
      }
    ]
  },
  {
    id: "planning",
    label: "Space Planning & Management",
    items: [
      {
        q: "Can you maximise space in a small apartment?",
        a: "Yes. We use efficient layouts, multifunctional furniture, customised storage and practical design ideas to maximise usable space."
      },
      {
        q: "Do you provide office space planning?",
        a: "Yes. We plan workstations, cabins, meeting rooms, reception areas, circulation spaces and collaborative zones."
      },
      {
        q: "Can you improve an existing office layout?",
        a: "We evaluate existing layouts and recommend improvements to space utilisation, employee movement and workstation arrangements."
      },
      {
        q: "Can you plan office space for a growing business?",
        a: "Yes. We help develop flexible layouts that accommodate current needs and future expansion."
      }
    ]
  },
  {
    id: "turnkey",
    label: "Turnkey Project Execution",
    items: [
      {
        q: "What is included in turnkey project execution?",
        a: "Depending on the agreed scope, it may include design coordination, material selection, vendor coordination, site execution, quality checks and handover."
      },
      {
        q: "Do you coordinate with contractors, suppliers and vendors?",
        a: "Yes. We coordinate with relevant contractors, suppliers, vendors and service providers as part of the agreed scope."
      },
      {
        q: "Will I receive regular project updates?",
        a: "Yes. We provide updates on progress, important activities, milestones and decisions throughout the agreed engagement."
      },
      {
        q: "Do you monitor execution quality?",
        a: "We carry out quality checks within the agreed scope to help ensure execution follows approved designs and specifications."
      },
      {
        q: "How long does a turnkey interior project take?",
        a: "Timelines depend on property size, design complexity, material availability, site conditions and execution scope. Expected milestones are discussed before work begins."
      }
    ]
  },
  {
    id: "renovation",
    label: "Renovation & Remodelling",
    items: [
      {
        q: "Do you renovate houses and apartments?",
        a: "Yes. We offer renovation and remodelling focused on improved layouts, updated interiors, functionality and aesthetics."
      },
      {
        q: "Can I renovate only one room?",
        a: "Yes. We undertake individual renovation projects for kitchens, bathrooms, bedrooms, living rooms and other specific areas."
      },
      {
        q: "Do you renovate offices and commercial properties?",
        a: "Yes. We provide renovation and remodelling for offices, retail shops, showrooms, restaurants and other commercial properties."
      },
      {
        q: "Can I renovate without changing the existing structure?",
        a: "We can explore options that retain the existing structure while improving interiors and functionality, subject to technical assessment."
      }
    ]
  },
  {
    id: "advisory",
    label: "Property Advisory & Development Consulting",
    items: [
      {
        q: "Can you evaluate a plot before construction?",
        a: "Yes. We provide preliminary site assessment and architectural planning inputs based on plot dimensions, location and intended construction."
      },
      {
        q: "Can you assess a property's development potential?",
        a: "We help assess development options, space utilisation and preliminary planning possibilities, subject to regulations and professional verification."
      },
      {
        q: "Do you provide redevelopment planning?",
        a: "Yes. We provide preliminary redevelopment planning and architectural design inputs to explore improvement or redevelopment opportunities."
      },
      {
        q: "Can you assess a property's suitability for commercial development?",
        a: "We evaluate layout, accessibility, location characteristics and preliminary suitability. Legal and regulatory approvals need qualified professional verification."
      },
      {
        q: "Do you provide real estate investment advice?",
        a: "We provide property assessment, space utilisation and development-related inputs. Financial, legal and investment decisions should be made with qualified professionals."
      }
    ]
  },
  {
    id: "support",
    label: "Project & Customer Support",
    items: [
      {
        q: "Is the initial consultation chargeable?",
        a: "Consultation charges, if applicable, will be communicated before confirming the meeting or discussion."
      },
      {
        q: "What information should I share before starting a project?",
        a: "Please share project location, property type, approximate area, requirements, budget and any available plans, photographs or reference images."
      },
      {
        q: "Can I request changes after approving plans?",
        a: "Changes can be discussed subject to technical feasibility and project scope. Additional costs or timeline changes may apply."
      },
      {
        q: "Do you accept projects outside Bengaluru?",
        a: "Projects outside Bengaluru may be considered based on location, scope, requirements and execution feasibility."
      },
      {
        q: "How can I get a quotation?",
        a: "Contact us with your project requirements, location, property details and approximate budget. We will discuss a proposal outlining scope, deliverables and estimated costs."
      }
    ]
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  )
};

export default function HomeFaqSection() {
  const [openGroup, setOpenGroup] = useState(faqGroups[0].id);
  const [openQuestion, setOpenQuestion] = useState(`${faqGroups[0].id}-0`);

  const handleGroupToggle = (id) => {
    if (openGroup === id) {
      setOpenGroup(null);
      return;
    }
    setOpenGroup(id);
    setOpenQuestion(`${id}-0`);
  };

  const handleQuestionToggle = (key) => {
    setOpenQuestion((prev) => (prev === key ? null : key));
  };

  return (
    <section className="hfaq-section" id="faq" aria-labelledby="hfaq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="container hfaq-grid">
        {/* Left Sticky Column */}
        <div className="hfaq-left">
          <div className="section-badge">
            <span className="dot" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 id="hfaq-title" className="hfaq-title">
            Looking for architects and interior designers in{" "}
            <span className="text-gold">Bangalore?</span>
          </h2>
          <p className="hfaq-lead">
            Choose a topic to see the relevant questions. Open any question to
            read its answer.
          </p>
          <a href="#enquiry" className="btn-gold hfaq-cta">
            Ask about your project &#8599;
          </a>
        </div>

        {/* Right Nested Accordion (Topic Accordion -> Question Accordion) */}
        <div className="hfaq-groups">
          {faqGroups.map((group) => {
            const isGroupOpen = openGroup === group.id;
            return (
              <div
                className={`hfaq-group${isGroupOpen ? " is-open" : ""}`}
                key={group.id}
              >
                <button
                  type="button"
                  className="hfaq-group-trigger"
                  aria-expanded={isGroupOpen}
                  onClick={() => handleGroupToggle(group.id)}
                >
                  <span className="hfaq-group-label">{group.label}</span>
                  <span className="hfaq-group-meta">
                    <span className="hfaq-group-count">
                      {group.items.length}
                    </span>
                    <span className="hfaq-group-chevron" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </span>
                </button>

                {isGroupOpen && (
                  <div className="hfaq-list">
                    {group.items.map((item, idx) => {
                      const qKey = `${group.id}-${idx}`;
                      const isOpen = openQuestion === qKey;
                      return (
                        <div
                          className={`hfaq-item${isOpen ? " is-open" : ""}`}
                          key={item.q}
                        >
                          <button
                            type="button"
                            className="hfaq-trigger"
                            aria-expanded={isOpen}
                            onClick={() => handleQuestionToggle(qKey)}
                          >
                            <span>{item.q}</span>
                            <span className="hfaq-icon" aria-hidden="true">
                              {isOpen ? "−" : "+"}
                            </span>
                          </button>
                          {isOpen && <p className="hfaq-answer">{item.a}</p>}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
