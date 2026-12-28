const elements = [
  {
    num: "01",
    title: "Seating & Spatial Layout",
    desc: "Proportioned L-sectionals, curved sofas, and accent armchairs positioned for balanced focal points and comfortable movement."
  },
  {
    num: "02",
    title: "TV Unit & Custom Millwork",
    desc: "Floating stone-and-veneer consoles, concealed cable channels, fluted paneling, and curated open shelving built to the millimeter."
  },
  {
    num: "03",
    title: "Lighting & False Ceiling",
    desc: "Warm architectural coves, dimmable spotlights, and statement chandeliers tuned for both bright daytime clarity and cozy evenings."
  },
  {
    num: "04",
    title: "Rugs, Drapery & Styling",
    desc: "Handwoven rugs, floor-to-ceiling sheer curtains, cushions, ceramics, and framed art that complete the room's character."
  }
];

export default function SpaceElementsSection() {
  return (
    <section className="sp-elements" aria-labelledby="sp-elements-title">
      <div className="container">
        <div className="sp-elements-header">
          <span className="sp-kicker">02 &mdash; WHAT WE DESIGN</span>
          <h2 id="sp-elements-title" className="sp-section-title">
            Every Layer, <span className="text-gold">Thoughtfully Built</span>
          </h2>
          <p className="sp-lead">
            From structural wall paneling down to the final accent cushion, our
            turnkey living room scope covers every functional and aesthetic
            detail.
          </p>
        </div>

        <div className="sp-elements-grid">
          {elements.map((item) => (
            <article className="sp-element-cell" key={item.num}>
              <span className="sp-el-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
