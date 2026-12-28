const nextProcessSteps = [
  {
    id: "01",
    icon: "ruler",
    title: "MEASUREMENTS ON SITE",
    mutedParts: null,
    text: "The first stage of any successful project is to collect accurate information about the space. This is a crucial step in the design process as it allows us to understand the characteristics and limitations of the space and create a design that suits your needs and preferences."
  },
  {
    id: "02",
    icon: "cube",
    title: "DETAILED FINAL PROJECT",
    mutedParts: ["DETAILED", "FINAL", "PROJECT"],
    text: "After the contract is signed, our team of designers and planners will start working on your project. At this stage, communication with you is very important to ensure that the project will be completed on time and that you will be completely satisfied with the final result."
  },
  {
    id: "03",
    icon: "grid",
    title: "TECHNICAL DOCUMENTATION",
    mutedParts: null,
    text: "Every elevation, lighting layout, electrical coordinate, and bespoke joinery drawing is carefully prepared so contractors and artisans execute each detail with millimeter precision."
  },
  {
    id: "04",
    icon: "key",
    title: "SUPERVISION & HANDOVER",
    mutedParts: null,
    text: "We oversee on-site execution from demolition to final styling, resolving details proactively and handing over a finished, move-in-ready environment that exceeds expectations."
  }
];

function ProcessIcon({ type }) {
  if (type === "ruler") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </svg>
    );
  }
  if (type === "cube") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21 16-9 5-9-5V8l9-5 9 5v8Z" />
        <path d="m3.3 8 8.7 5 8.7-5" />
        <path d="M12 22V13" />
      </svg>
    );
  }
  if (type === "grid") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="m11 12 9-9" />
      <path d="m16 7 3 3" />
      <path d="m19 4 2 2" />
    </svg>
  );
}

export default function StickyProcessSection() {
  return (
    <section className="ab2-process" aria-labelledby="ab2-process-title">
      <div className="container ab2-process-layout">
        <aside className="ab2-process-left">
          <div className="ab2-process-kicker">
            <span className="ab2-process-num">3</span>
            <span className="ab2-process-pill">How we do it</span>
          </div>
          <h2 id="ab2-process-title">
            OUR <span className="text-gold">PROCESS</span>
          </h2>
          <p>
            We start with a detailed understanding of your needs, preferences
            and budget. We will take the time to listen to your ideas and
            vision, and work with you to create a design plan that reflects your
            unique style and personality.
          </p>
          <a href="/#spaces" className="ab2-process-btn">
            <span>PROJECTS</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </aside>

        <div className="ab2-process-cards">
          {nextProcessSteps.map((step) => (
            <article className="ab2-process-card" key={step.id}>
              <div className="ab2-process-icon" aria-hidden="true">
                <ProcessIcon type={step.icon} />
              </div>
              <h3>
                {step.mutedParts ? (
                  <>
                    <span className="is-bright">{step.mutedParts[0]}</span>{" "}
                    <span className="is-mid">{step.mutedParts[1]}</span>{" "}
                    <span className="is-dim">{step.mutedParts[2]}</span>
                  </>
                ) : (
                  step.title
                )}
              </h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
