import Image from "next/image";

const otherSpaces = [
  {
    num: "02",
    title: "Bedroom",
    subtitle: "Beds, wardrobes & calming nightstands",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa659a79d104f28ed8211c3_Category(Bedroom)%20image.webp"
  },
  {
    num: "03",
    title: "Dining",
    subtitle: "Tables, chairs & elegant sideboards",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa646039071f36b97e5e66c_Category(Dining)%20image.webp"
  },
  {
    num: "04",
    title: "Storage",
    subtitle: "Shelving, cabinets & smart organizers",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa645dcc8e3decbefd792a2_Category(Storage)%20image.webp"
  },
  {
    num: "05",
    title: "Home Office",
    subtitle: "Desks, task chairs & bookcases",
    image:
      "https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa645b4ed5eeea13b547c23_Category(Home%20Office)%20image.webp"
  }
];

export default function OtherSpacesSection() {
  return (
    <section className="sp-others" aria-labelledby="sp-others-title">
      <div className="container">
        <div className="sp-others-header">
          <span className="sp-kicker">EXPLORE MORE</span>
          <h2 id="sp-others-title" className="sp-section-title">
            Other <span className="text-gold">Spaces</span>
          </h2>
        </div>

        <div className="sp-others-grid">
          {otherSpaces.map((space) => (
            <a href="/#spaces" className="sp-other-card" key={space.num}>
              <Image
                src={space.image}
                alt={space.title}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                unoptimized
              />
              <div className="sp-other-scrim" />
              <span className="sp-other-num">{space.num}</span>
              <div className="sp-other-body">
                <h3>{space.title}</h3>
                <p>{space.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
