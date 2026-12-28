import Image from "next/image";

const spaces = [
  {
    num: "01",
    title: "Living Room",
    subtitle: "Sofas, armchairs & statement accent pieces",
    href: "/spaces/living-room",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa659eb79cc6cc76853d21d_Category(Living%20room)%20image.webp",
    span: "space-tall"
  },
  {
    num: "02",
    title: "Bedroom",
    subtitle: "Beds, wardrobes & calming nightstands",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa659a79d104f28ed8211c3_Category(Bedroom)%20image.webp",
    span: "space-normal"
  },
  {
    num: "03",
    title: "Dining",
    subtitle: "Tables, chairs & elegant sideboards",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa646039071f36b97e5e66c_Category(Dining)%20image.webp",
    span: "space-normal"
  },
  {
    num: "04",
    title: "Storage",
    subtitle: "Shelving, cabinets & smart organizers",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa645dcc8e3decbefd792a2_Category(Storage)%20image.webp",
    span: "space-normal"
  },
  {
    num: "05",
    title: "Home Office",
    subtitle: "Desks, task chairs & bookcases",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa645b4ed5eeea13b547c23_Category(Home%20Office)%20image.webp",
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
              Browse by Space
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
