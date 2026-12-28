import Image from "next/image";

const standards = [
  {
    step: "Standard 01",
    num: "01",
    kicker: "CORE BOARDS & HARDWARE",
    title: "Built on moisture-resistant cores.",
    text: "We specify IS:710 BWP (Boiling Water Proof) plywood and HDHMR boards paired with soft-close Hettich or Hafele hardware — engineered to resist warping, humidity, and termites across Indian climates.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=84",
    alt: "Architectural interior material selection and technical drawings",
    tags: ["BWP / HDHMR core", "Termite-resistant"],
    reverse: false
  },
  {
    step: "Standard 02",
    num: "02",
    kicker: "SURFACES & TEXTURES",
    title: "Honest materials that age gracefully.",
    text: "From natural teak and oak veneers to fluted timber panels, lime plaster, microcement, and Kota or marble stone accents — every finish is chosen for tactile warmth and easy everyday upkeep.",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=84",
    alt: "Natural oak veneer, stone, and warm neutral living room finishes",
    tags: ["Natural veneers", "Low-VOC finishes"],
    reverse: true
  },
  {
    step: "Standard 03",
    num: "03",
    kicker: "LAYERED LIGHTING",
    title: "Moods that shift from day to night.",
    text: "We replace harsh single ceiling fixtures with a three-layer lighting plan: concealed ambient coves, focused reading lamps, and accent wall grazers — thoughtfully spaced around ceiling fans.",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=84",
    alt: "Warm layered living room lighting with sculptural floor lamp",
    tags: ["Ambient + task LEDs", "Smart-switch ready"],
    reverse: false
  }
];

export default function SpaceMaterialsSection() {
  return (
    <section className="sp-materials" aria-labelledby="sp-materials-title">
      <div className="container">
        <div className="sp-materials-header">
          <span className="sp-kicker">04 &mdash; MATERIAL STANDARDS</span>
          <h2 id="sp-materials-title" className="sp-section-title">
            Materials &amp; <span className="text-gold">Craft Standards</span>
          </h2>
          <p className="sp-materials-sub">
            The difference between a living room that looks good on handover day
            and one that stays effortless a decade later lies in what is behind
            the finish.
          </p>
        </div>

        <div className="sp-materials-rows">
          {standards.map((row) => (
            <article
              key={row.num}
              className={`sp-material-row${row.reverse ? " is-reverse" : ""}`}
            >
              <div className="sp-material-img">
                <Image
                  src={row.image}
                  alt={row.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  unoptimized
                />
                <span className="sp-material-pill">
                  <span className="dot" />
                  {row.step}
                </span>
              </div>

              <div className="sp-material-card">
                <div className="sp-material-card-top">
                  <span className="sp-material-num">{row.num}</span>
                  <span className="sp-material-line" aria-hidden="true" />
                  <span className="sp-material-kicker">{row.kicker}</span>
                </div>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                <div className="sp-material-tags">
                  {row.tags.map((tag) => (
                    <span className="sp-material-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
