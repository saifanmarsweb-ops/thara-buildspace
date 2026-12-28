import Image from "next/image";

const howItsMadeSteps = [
  {
    step: "Step 01",
    num: "01",
    kicker: "DESIGN & SOURCE",
    title: "It starts with a sketch.",
    text: "Every interior begins on paper. We map spatial flow and daylight, then curate sustainable timber, natural stone, and timeless finishes chosen for how they age and feel.",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=84",
    alt: "Warm sculptural floor lamp and natural timber shelf in sunlight",
    tags: ["Sustainable materials", "Curated finishes"],
    reverse: false
  },
  {
    step: "Step 02",
    num: "02",
    kicker: "BUILD & FINISH",
    title: "Crafted with precision on site.",
    text: "Our architects and master craftsmen build custom joinery, lighting details, and surface finishes with close site supervision — checked against a strict 40-point quality review.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=84",
    alt: "Handcrafted leather chair and custom oak interior joinery",
    tags: ["40-point check", "Dedicated supervision"],
    reverse: true
  },
  {
    step: "Step 03",
    num: "03",
    kicker: "HANDOVER & STYLING",
    title: "Styled & ready to live in.",
    text: "From final furniture placement to layered lighting and soft furnishings, our team completes every touch and hands over a serene, move-in-ready space.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=84",
    alt: "Finished living space styled with armchair and pendant light",
    tags: ["Turnkey handover", "Final styling"],
    reverse: false
  }
];

export default function HowItsMadeSection() {
  return (
    <section className="ab2-made" aria-labelledby="ab2-made-title">
      <div className="container">
        <div className="ab2-made-header">
          <span className="ab2-kicker">06 &mdash; HOW IT&apos;S MADE</span>
          <h2 id="ab2-made-title">
            Every Space, <span className="text-gold">Crafted by Hand.</span>
          </h2>
          <p>
            A slower, more considered way of designing interiors &mdash; from
            the first sketch to final handover.
          </p>
        </div>

        <div className="ab2-made-rows">
          {howItsMadeSteps.map((row) => (
            <article
              key={row.num}
              className={`ab2-made-row${row.reverse ? " is-reverse" : ""}`}
            >
              <div className="ab2-made-img">
                <Image
                  src={row.image}
                  alt={row.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  unoptimized
                />
                <span className="ab2-made-pill">
                  <span className="dot" />
                  {row.step}
                </span>
              </div>

              <div className="ab2-made-card">
                <div className="ab2-made-card-top">
                  <span className="ab2-made-num">{row.num}</span>
                  <span className="ab2-made-line" aria-hidden="true" />
                  <span className="ab2-made-kicker">{row.kicker}</span>
                </div>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                <div className="ab2-made-tags">
                  {row.tags.map((tag) => (
                    <span className="ab2-made-tag" key={tag}>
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
