import Image from "next/image";

const principles = [
  {
    num: "01",
    title: "Proportion & Daylight",
    desc: "Sun-path studies, window apertures, and open sightlines shaped before decorative finishes.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=84",
    alt: "Bright daylit architectural interior"
  },
  {
    num: "02",
    title: "Flush Millwork Junctions",
    desc: "Shadow-gap skirting, concealed door frames, and mitered stone edges drafted in section.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=84",
    alt: "Precision interior joinery and clean wall lines"
  },
  {
    num: "03",
    title: "Climate-Smart Materials",
    desc: "IS:710 BWP plywood, HDHMR cores, natural stone, and lime plaster built for Indian summers.",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=84",
    alt: "Natural stone, oak veneer, and matte lime plaster"
  }
];

export default function ExpertiseStandardsSection() {
  return (
    <section className="ex-standards" aria-labelledby="ex-standards-title">
      <div className="container">
        <div className="ex-standards-head">
          <span className="ex-kicker">03 &mdash; DESIGN PRINCIPLES</span>
          <h2 id="ex-standards-title" className="ex-section-title">
            Precision Behind <span className="text-gold">Every Plane</span>
          </h2>
        </div>

        <div className="ex-portrait-grid">
          {principles.map((item) => (
            <article className="ex-portrait-card" key={item.num}>
              <div className="ex-portrait-img">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  unoptimized
                />
                <span className="ex-portrait-num">{item.num}</span>
              </div>
              <div className="ex-portrait-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
