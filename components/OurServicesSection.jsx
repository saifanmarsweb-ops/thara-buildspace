"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Button from "./Button";

const services = [
  {
    num: "01",
    title: "Architecture & Building Design",
    desc: "Architectural planning and building design for independent houses, villas, apartments and commercial properties, including floor plans, elevations and 3D visualisations.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    alt: "Warm contemporary residential living room interior"
  },
  {
    num: "02",
    title: "Residential Interior Design",
    desc: "Personalised home interiors, modular kitchens, wardrobes, living spaces and complete home design solutions that reflect your lifestyle and preferences.",
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80",
    alt: "Modern interior design studio consultation and material review"
  },
  {
    num: "03",
    title: "Commercial Interior Design",
    desc: "Functional and visually engaging interiors for corporate offices, IT workplaces, retail stores, showrooms, restaurants and hospitality spaces.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    alt: "Bright modern commercial office interior"
  },
  {
    num: "04",
    title: "Commercial Space Consulting",
    desc: "Assistance in evaluating and planning commercial properties based on location, accessibility, budget, business requirements and future growth.",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=800&q=80",
    alt: "Curated custom furniture and minimalist interior styling"
  },
  {
    num: "05",
    title: "Space Planning & Management",
    desc: "Smart layouts and efficient space utilisation for homes, offices and commercial establishments, making every square foot more purposeful.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    alt: "Warm contemporary residential living room interior"
  },
  {
    num: "06",
    title: "Turnkey Project Execution",
    desc: "Coordinated project delivery covering design, material selection, vendor coordination, site execution and quality checks, based on the agreed scope.",
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80",
    alt: "Modern interior design studio consultation and material review"
  },
  {
    num: "07",
    title: "Renovation & Remodelling",
    desc: "Transforming existing homes, offices and commercial properties through improved layouts, contemporary designs and functional upgrades.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    alt: "Bright modern commercial office interior"
  },
  {
    num: "08",
    title: "Property Advisory & Development Consulting",
    desc: "Preliminary property assessment, development potential evaluation, redevelopment planning and space utilisation consulting to support informed property decisions.",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=800&q=80",
    alt: "Curated custom furniture and minimalist interior styling"
  }
];

export default function OurServicesSection() {
  const trackRef = useRef(null);
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0
  });
  const [dragging, setDragging] = useState(false);

  const scrollCards = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir * 354,
      behavior: "smooth"
    });
  };

  const handlePointerDown = (e) => {
    if (!trackRef.current || e.pointerType === "touch") return;
    dragState.current.isDown = true;
    dragState.current.startX = e.pageX - trackRef.current.offsetLeft;
    dragState.current.scrollLeft = trackRef.current.scrollLeft;
    setDragging(true);
    trackRef.current.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = (e) => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;
    setDragging(false);
    trackRef.current?.releasePointerCapture?.(e.pointerId);
  };

  return (
    <section
      className="our-services-section"
      id="our-services"
      aria-labelledby="our-services-title"
    >
      <div className="our-services-bg-pattern" aria-hidden="true" />

      <div className="container our-services-layout">
        {/* Left Info Column */}
        <div className="our-services-left">
          <div className="section-badge">
            <span className="dot" />
            OUR SERVICES
          </div>

          <div className="our-services-heading-wrap">

            <h2 className="our-services-title" id="our-services-title">
              Explore Our
              <br />
              Comprehensive
              <br />
              <span className="text-gold">
                Interior Design
                <br />
                Services
              </span>
            </h2>
          </div>

          <p className="our-services-desc">
            We believe that every space has the power to inspire, and that great
            design brings that inspiration to life. Our mission is to craft
            environments that stir creativity, evoke emotion, and reflect the
            essence of those who inhabit them.
          </p>

          <div className="our-services-actions">
            <Button
              href="#services"
              variant="outline"
              className="btn-outline-dark"
            >
              <span>Explore All Services</span>
              <span className="btn-arrow">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="8 7 17 7 17 16" />
                </svg>
              </span>
            </Button>

            <div className="our-services-nav">
              <button
                type="button"
                className="services-nav-btn"
                aria-label="Previous service"
                onClick={() => scrollCards(-1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                className="services-nav-btn"
                aria-label="Next service"
                onClick={() => scrollCards(1)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right Horizontally Scrollable Cards */}
        <div className="our-services-track-wrap">
          <div
            className={`our-services-track${dragging ? " is-dragging" : ""}`}
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
          >
            {services.map((service) => (
              <article className="our-service-card" key={service.num}>
                <Image
                  src={service.image}
                  alt={service.alt}
                  width={800}
                  height={1020}
                  draggable={false}
                  unoptimized
                />
                <div className="our-service-scrim" />
                <span className="our-service-num">{service.num}</span>
                <div className="our-service-body">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
