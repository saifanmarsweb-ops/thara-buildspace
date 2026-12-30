import Image from "next/image";

const spaces = [
  {
    num: "01",
    title: "Welcoming environments",
    subtitle: "Commercial - Salon",
    href: "#",
    image:
      "images/space/Welcoming environments.webp",
    span: "space-tall"
  },
  {
    num: "02",
    title: "Bedrooms with personality",
    subtitle: "Residential - Bedroom",
    image:
      "images/space/Bedrooms with personality.webp",
    span: "space-normal"
  },
  {
    num: "03",
    title: "Comfort with character",
    subtitle: "Residential - Living Room",
    image:
      "images/space/Comfort with character.webp",
    span: "space-normal"
  },
  {
    num: "04",
    title: "Details that matter",
    subtitle: "Residential - Bedroom",
    image:
      "images/space/Details that matter.webp",
    span: "space-normal"
  },
  {
    num: "05",
    title: "Welcoming spaces",
    subtitle: "Residential - Home",
    image:
      "images/space/Welcoming spaces.webp",
    span: "space-normal"
  }
];

export default function BrowseBySpaceSection() {
  return (
    <section
      className="choroo-spaces-section"
      id="spaces"
      aria-labelledby="spaces-title"
    >
      <div className="container">
        <div className="choroo-section-header">
          <div className="choroo-eyebrow">02 &mdash; Categories</div>
          <div className="choroo-header-row">
            <h2 className="choroo-title" id="spaces-title">
              Browse by <span className="text-gold">Space</span>
            </h2>
            <p className="choroo-subtitle">
              Carefully curated furniture for every room in your home.
            </p>
          </div>
        </div>

        <div className="choroo-spaces-grid">
          {spaces.map((space) => (
            <a
              key={space.num}
              href={space.href || "#products"}
              className={`choroo-space-card ${space.span}`}
            >
              <Image
                src={space.image}
                alt={space.title}
                width={900}
                height={900}
                unoptimized
              />
              <div className="choroo-space-scrim" />
              <span className="choroo-space-num">{space.num}</span>
              <div className="choroo-space-body">
                <h3>{space.title}</h3>
                <p>{space.subtitle}</p>
              </div>
              <span className="choroo-space-arrow" aria-hidden="true">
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
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
