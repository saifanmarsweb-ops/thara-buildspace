import Button from "./Button";

const expertiseItems = [
  {
    num: "01",
    title: "Interior Architecture",
    href: "/expertise/interior-architecture",
    desc: "We shape interior environments through thoughtful spatial planning, architectural detailing, and a balanced approach to form and function."
  },
  {
    num: "02",
    title: "Residential Design",
    desc: "From private apartments to luxury homes, we create comfortable living environments that reflect your lifestyle."
  },
  {
    num: "03",
    title: "Commercial Interiors",
    desc: "We design professional and welcoming commercial spaces that strengthen brand identity and improve everyday experiences."
  },
  {
    num: "04",
    title: "Renovation & Remodeling",
    desc: "We reimagine existing spaces with smart layouts, modern finishes, and carefully considered architectural improvements."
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
              <span>Our Expertise</span>
            </div>

            <h2 className="struxora-title" id="expertise-title">
              Thoughtful Design for Every Space.
            </h2>

            <p className="struxora-desc">
              We offer a complete range of interior design services, tailored to
              transform spaces into meaningful experiences.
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
