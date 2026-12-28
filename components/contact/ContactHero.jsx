import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="ct-hero" aria-label="Contact Thara Buildspace">
      <Image
        src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=86"
        alt="Thara Buildspace contemporary interior studio"
        fill
        priority
        sizes="100vw"
        unoptimized
      />
      <div className="ct-hero-overlay" />
      <div className="container ct-hero-content">
        <h1>Contact us</h1>
        <nav aria-label="Breadcrumb" className="ct-breadcrumb">
          <a href="/">HOME</a>
          <span>-</span>
          <strong>CONTACT US</strong>
        </nav>
      </div>
    </section>
  );
}
