"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import Navigation, { megaServices } from "./Navigation";
import SocialLinks from "./SocialLinks";

function Brand({ compact = false }) {
  return (
    <a
      href="/"
      className={`brand-logo${compact ? " compact" : ""}`}
      aria-label="Thara Buildspace Home"
    >
      <img
        src="/images/thara-logo.png"
        alt="Thara Buildspace Interior Design"
        className="brand-mark-img"
      />
    </a>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="7" cy="7" r="2.1" />
      <circle cx="17" cy="7" r="2.1" />
      <circle cx="7" cy="17" r="2.1" />
      <circle cx="17" cy="17" r="2.1" />
    </svg>
  );
}

function ThinChevron() {
  return (
    <svg
      className="nav-chevron-svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="4 6 8 10 12 6" />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="container header-inner">
          <div className="header-left">
            <Brand />
            <Navigation />
          </div>

          <div className="header-right">
            <SocialLinks
              className="header-social-icons"
              itemClass="header-social-btn"
            />

            <Button href="/#enquiry">Get In Touch</Button>

            <button
              className="icon-btn"
              type="button"
              aria-label="Open Menu"
              aria-expanded={menuOpen}
              aria-controls="offcanvasMenu"
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <aside
        className={`offcanvas${menuOpen ? " open" : ""}`}
        id="offcanvasMenu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="offcanvas-header">
          <Brand compact />
          <button
            className="overlay-close"
            type="button"
            aria-label="Close Menu"
            onClick={() => setMenuOpen(false)}
          >
            &times;
          </button>
        </div>

        <ul className="mobile-nav">
          <li>
            <a href="/#about" onClick={() => setMenuOpen(false)}>
              About Us
            </a>
          </li>

          <li className={`mobile-has-sub${mobileServicesOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="mobile-sub-toggle"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
            >
              <span>Our Services</span>
              <ThinChevron />
            </button>

            {mobileServicesOpen && (
              <ul className="mobile-sub-list">
                {megaServices.map((service) => (
                  <li key={service.num}>
                    <a href={service.href} onClick={() => setMenuOpen(false)}>
                      <span className="mobile-sub-num">{service.num}</span>
                      <span>{service.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li>
            <a href="/#spaces" onClick={() => setMenuOpen(false)}>
              Portfolio
            </a>
          </li>
          <li>
            <a href="/#testimonials" onClick={() => setMenuOpen(false)}>
              Testimonials
            </a>
          </li>
          <li>
            <a href="/#faq" onClick={() => setMenuOpen(false)}>
              FAQs
            </a>
          </li>
          <li>
            <a href="/#enquiry" onClick={() => setMenuOpen(false)}>
              Contact Us
            </a>
          </li>
        </ul>

        <div className="offcanvas-footer">
          <SocialLinks
            className="header-social-icons offcanvas-socials"
            itemClass="header-social-btn"
          />
          <p>
            Call Us: <strong>+91 70226 64007</strong>
          </p>
          <Button href="/#enquiry" onClick={() => setMenuOpen(false)}>
            Get In Touch
          </Button>
        </div>
      </aside>
      <div
        className={`backdrop${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}
