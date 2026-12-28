"use client";

import { useState } from "react";
import Image from "next/image";

const styles = ["All", "Modern", "Minimalist", "Luxury"];

const galleryItems = [
  {
    id: 1,
    title: "Warm Minimalist Lounge",
    category: "Minimalist",
    area: "420 sq. ft.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=84"
  },
  {
    id: 2,
    title: "Double-Height Villa Living",
    category: "Luxury",
    area: "680 sq. ft.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=84"
  },
  {
    id: 3,
    title: "Soft Nordic Apartment",
    category: "Modern",
    area: "340 sq. ft.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=84"
  },
  {
    id: 4,
    title: "Open-Plan Courtyard Living",
    category: "Luxury",
    area: "560 sq. ft.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=84"
  }
];

export default function SpaceGallerySection() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === active);

  return (
    <section className="sp-gallery" aria-labelledby="sp-gallery-title">
      <div className="container">
        <div className="sp-gallery-header">
          <div>
            <span className="sp-kicker">01 &mdash; INSPIRATION GALLERY</span>
            <h2 id="sp-gallery-title" className="sp-section-title">
              Living Room <span className="text-gold">Concepts</span>
            </h2>
          </div>

          <div className="sp-filter-tabs" role="tablist" aria-label="Filter living room styles">
            {styles.map((style) => (
              <button
                key={style}
                type="button"
                role="tab"
                aria-selected={active === style}
                className={`sp-filter-btn${active === style ? " is-active" : ""}`}
                onClick={() => setActive(style)}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="sp-gallery-grid">
          {filtered.map((item) => (
            <article className="sp-gallery-card" key={item.id}>
              <div className="sp-gallery-img">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  unoptimized
                />
                <span className="sp-gallery-tag">{item.category}</span>
              </div>
              <div className="sp-gallery-meta">
                <h3>{item.title}</h3>
                <span>{item.area}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
