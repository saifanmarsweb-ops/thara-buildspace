"use client";

import { useState } from "react";
import Image from "next/image";

const disciplines = [
  {
    id: "spatial",
    label: "Spatial Planning",
    title: "Layouts built around how you actually live.",
    desc: "We analyze structural columns, daylight direction, privacy gradients, and Vastu preferences to create clear, flexible floor plans.",
    points: [
      "As-built laser survey & zoning options",
      "Non-load-bearing partition modifications",
      "Furniture scale & circulation clearances",
      "Foyer, living, dining & service flow"
    ],
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=84",
    alt: "Architectural spatial planning drawings"
  },
  {
    id: "elevations",
    label: "Elevations & Joinery",
    title: "Every wall & cabinet drawn to the millimeter.",
    desc: "Detailed CAD wall elevations and joinery sections ensure flush doors, crisp stone miters, and zero guesswork for carpenters on site.",
    points: [
      "Dimensioned internal wall elevations",
      "Kitchen, wardrobe & vanity internals",
      "Shadow-gap skirting & concealed door frames",
      "Bespoke staircase & arch detailing"
    ],
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=84",
    alt: "Detailed bespoke interior millwork and wall paneling"
  },
  {
    id: "lighting",
    label: "Lighting & RCP",
    title: "Architectural ceilings & layered illumination.",
    desc: "We draft clean Reflected Ceiling Plans (RCP) that align recessed coves, linear profiles, fans, and AC diffusers into one serene plane.",
    points: [
      "Reflected ceiling & gypsum section drawings",
      "Ambient, task & accent lighting layers",
      "Fan, smoke detector & AC diffuser alignment",
      "Warm dimming & scene-switch planning"
    ],
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=84",
    alt: "Warm layered architectural lighting design"
  },
  {
    id: "mep",
    label: "MEP Coordination",
    title: "Hidden engineering resolved before demolition.",
    desc: "Mechanical, electrical, and plumbing lines are coordinated cleanly inside walls and slabs so nothing clashes during execution.",
    points: [
      "Switchboard loops & circuit schedules",
      "Concealed TV, soundbar & Wi-Fi conduits",
      "Plumbing & wet-area slope coordination",
      "Smart-home automation readiness"
    ],
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=84",
    alt: "On-site architectural MEP coordination"
  }
];

export default function ExpertiseScopeSection() {
  const [activeId, setActiveId] = useState(disciplines[0].id);
  const current = disciplines.find((d) => d.id === activeId) || disciplines[0];

  return (
    <section className="ex-scope" aria-labelledby="ex-scope-title">
      <div className="container">
        <div className="ex-scope-head">
          <div>
            <span className="ex-kicker">01 &mdash; DISCIPLINE MATRIX</span>
            <h2 id="ex-scope-title" className="ex-section-title">
              What Interior Architecture{" "}
              <span className="text-gold">Covers</span>
            </h2>
          </div>

          <div className="ex-tabs" role="tablist" aria-label="Interior architecture disciplines">
            {disciplines.map((d) => (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={d.id === activeId}
                className={`ex-tab-btn${d.id === activeId ? " is-active" : ""}`}
                onClick={() => setActiveId(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ex-tab-panel" role="tabpanel">
          <div className="ex-tab-copy">
            <h3>{current.title}</h3>
            <p>{current.desc}</p>
            <ul className="ex-check-list">
              {current.points.map((pt) => (
                <li key={pt}>
                  <span className="ex-check-dot" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ex-tab-media">
            <Image
              key={current.id}
              src={current.image}
              alt={current.alt}
              fill
              sizes="(max-width: 960px) 100vw, 48vw"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
