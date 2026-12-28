import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="ab2-hero" aria-label="About Thara Buildspace">
      <Image
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=86"
        alt="Contemporary architectural interior"
        fill
        priority
        sizes="100vw"
        unoptimized
      />
      <div className="ab2-hero-overlay" />
      <div className="container ab2-hero-content">
        <h1>About us</h1>
        <nav aria-label="Breadcrumb" className="ab2-breadcrumb">
          <a href="/">HOME</a>
          <span>-</span>
          <strong>ABOUT US</strong>
        </nav>
      </div>
    </section>
  );
}
