const steps = [
  {
    num: "01",
    title: "Site Survey & Brief",
    desc: "Laser as-built measurements, column checks, daylight audit, and spatial brief."
  },
  {
    num: "02",
    title: "Concept & 3D Study",
    desc: "Zoning layouts, circulation studies, 3D views, and physical material boards."
  },
  {
    num: "03",
    title: "GFC CAD Drawings",
    desc: "Full wall elevations, RCP lighting, MEP sheets, and joinery section drawings."
  },
  {
    num: "04",
    title: "Build & Handover",
    desc: "Stage inspections, site coordination, and snag-free architectural handover."
  }
];

export default function ExpertiseProcessSection() {
  return (
    <section className="ex-dark-process" aria-labelledby="ex-process-title">
      <div className="container">
        <div className="ex-dark-head">
          <span className="ex-kicker ex-kicker-gold">
            04 &mdash; ARCHITECTURAL WORKFLOW
          </span>
          <h2 id="ex-process-title" className="ex-section-title is-light">
            From Survey to <span className="text-gold">Handover</span>
          </h2>
        </div>

        <div className="ex-h-steps">
          <div className="ex-h-line" aria-hidden="true" />
          {steps.map((step) => (
            <article className="ex-h-step" key={step.num}>
              <span className="ex-h-node">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
