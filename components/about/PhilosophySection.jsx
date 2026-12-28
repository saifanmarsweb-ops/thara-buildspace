const philosophy = [
  {
    number: "01",
    title: "Material honesty",
    text: "Solid timber and natural textiles — nothing hidden, nothing synthetic where it matters. What you see is what you live with."
  },
  {
    number: "02",
    title: "Made by hand",
    text: "Every joint, finish, and detail is executed by skilled artisans — never rushed or generic — and carefully reviewed before handover."
  },
  {
    number: "03",
    title: "Designed to last",
    text: "Timeless proportions and durable materials ensure each space can be lived in, loved, and enjoyed for decades to come."
  }
];

export default function PhilosophySection() {
  return (
    <section
      className="ab2-philosophy"
      id="ab2-philosophy"
      aria-labelledby="ab2-phil-title"
    >
      <div className="container">
        <div className="ab2-phil-header">
          <span className="ab2-kicker">02 &mdash; OUR PHILOSOPHY</span>
          <h2 id="ab2-phil-title">
            We Believe a Home Should Be Built Slowly &mdash; From Honest
            Materials, by Real Hands, To Last Not{" "}
            <span className="text-gold">Seasons but Generations.</span>
          </h2>
        </div>

        <div className="ab2-phil-cards">
          {philosophy.map((item) => (
            <article className="ab2-phil-card" key={item.number}>
              <span className="ab2-phil-num">{item.number}</span>
              <span className="ab2-phil-line" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
