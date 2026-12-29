import Image from "next/image";

export default function ExpertiseHero() {
  return (
    <section className="ex-hero" aria-label="Interior Architecture">
      <Image
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=86"
        alt="Architectural interior space by Thara Buildspace"
        fill
        priority
        sizes="100vw"
        unoptimized
      />
      <div className="ex-hero-overlay" />
      <div className="container ex-hero-content">
        <h1>Interior Architecture</h1>
        <nav aria-label="Breadcrumb" className="ex-breadcrumb">
          <a href="/">HOME</a>
          <span>-</span>
          <a href="/#expertise">EXPERTISE</a>
          <span>-</span>
          <strong>INTERIOR ARCHITECTURE</strong>
        </nav>
      </div>
    </section>
  );
}
