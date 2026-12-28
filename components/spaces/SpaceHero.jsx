import Image from "next/image";

export default function SpaceHero() {
  return (
    <section className="sp-hero" aria-label="Living Room Interior Design">
      <Image
        src="https://cdn.prod.website-files.com/6a9d0464a0d7718f54d814e3/6aa659eb79cc6cc76853d21d_Category(Living%20room)%20image.webp"
        alt="Thara Buildspace Living Room Interior"
        fill
        priority
        sizes="100vw"
        unoptimized
      />
      <div className="sp-hero-overlay" />
      <div className="container sp-hero-content">
        <h1>Living Room</h1>
        <nav aria-label="Breadcrumb" className="sp-breadcrumb">
          <a href="/">HOME</a>
          <span>-</span>
          <a href="/#spaces">SPACES</a>
          <span>-</span>
          <strong>LIVING ROOM</strong>
        </nav>
      </div>
    </section>
  );
}
