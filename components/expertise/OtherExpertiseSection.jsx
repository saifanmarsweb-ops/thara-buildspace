const others = [
  {
    num: "02",
    title: "Residential Design",
    desc: "From private apartments to luxury villas, calm homes tailored around your everyday lifestyle."
  },
  {
    num: "03",
    title: "Commercial Interiors",
    desc: "Purpose-built workplaces, studios, and hospitality spaces that elevate your brand identity."
  },
  {
    num: "04",
    title: "Renovation & Remodeling",
    desc: "Thoughtful re-planning, modern finishes, and structural upgrades that breathe new life into existing spaces."
  }
];

export default function OtherExpertiseSection() {
  return (
    <section className="ex-others" aria-labelledby="ex-others-title">
      <div className="container">
        <div className="ex-others-header">
          <span className="ex-kicker">EXPLORE MORE</span>
          <h2 id="ex-others-title" className="ex-section-title">
            Other <span className="text-gold">Expertise</span>
          </h2>
        </div>

        <div className="ex-others-grid">
          {others.map((item) => (
            <a href="/#expertise" className="ex-other-card" key={item.num}>
              <span className="ex-other-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="ex-other-link">
                Explore <span aria-hidden="true">&#8599;</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
