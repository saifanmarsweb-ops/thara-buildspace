import Button from "./Button";

const expertiseItems = [
  {
    num: "01",
    title: "Listen & Understand",
    href: "/expertise/interior-architecture",
    desc: "Your vision, lifestyle, business needs, site details and budget. We take the time to understand every aspect of your project before we begin designing."
  },
  {
    num: "02",
    title: "Plan & Design",
    desc: "Layouts, design directions, materials and practical possibilities. We create thoughtful and functional designs that reflect your vision and lifestyle."
  },
  {
    num: "03",
    title: "Coordinate & Create",
    desc: "Agreed project coordination, vendors and execution activities. We manage the entire process to ensure your project is delivered on time, within budget and to the highest standards."
  },
  {
    num: "04",
    title: "Review & Handover",
    desc: "Quality checks within the agreed scope and project handover. We ensure that your project is completed to the highest standards and that you are completely satisfied with the final result."
  }
];

export default function ExpertiseSection() {
  return (
    <section
      className="struxora-expertise-section"
      id="expertise"
      aria-labelledby="expertise-title"
    >
      <div className="container">
        <div className="struxora-expertise-layout">
          <div className="struxora-expertise-left">
            <div className="struxora-eyebrow">
              <span className="dot" />
              <span>The project journey</span>
            </div>

            <h2 className="struxora-title" id="expertise-title">
              Our Expertise.<br />
              <span className="text-gold">One Connected Approach.</span>
            </h2>

            <p className="struxora-desc">
              From the first conversation to the final handover, we bring multiple disciplines together to make your project journey more organised and seamless.
            </p>

            <Button href="#contact" variant="outline" className="btn-outline-dark">
              <span>Explore Our Expertise</span>
              <span className="btn-arrow">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="8 7 17 7 17 16" />
                </svg>
              </span>
            </Button>
          </div>

          <div className="struxora-expertise-list">
            {expertiseItems.map((item) => {
              const cardContent = (
                <>
                  <span className="struxora-exp-num">{item.num}</span>
                  <div className="struxora-exp-body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="struxora-exp-arrow" aria-hidden="true">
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
                </>
              );

              return item.href ? (
                <a className="struxora-expertise-row" href={item.href} key={item.num}>
                  {cardContent}
                </a>
              ) : (
                <article className="struxora-expertise-row" key={item.num}>
                  {cardContent}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
