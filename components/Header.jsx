"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import Navigation from "./Navigation";

function Brand({ compact = false }) {
  return (
    <a href="#home" className={`brand-logo${compact ? " compact" : ""}`} aria-label="Thara Buildspace Home">
      <img
        src="/images/thara-logo.png"
        alt="Thara Buildspace Interior Design"
        className="brand-mark-img"
      />
      <span className="brand-wordmark">
        <strong>THARA</strong>
        <small>BUILDSPACE</small>
      </span>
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

function PhoneIcon() {
  return (
    <svg
      className="icon-phone"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
            <a href="tel:+919876543210" className="header-phone">
              <span className="phone-circle">
                <PhoneIcon />
              </span>
              <span className="phone-meta">
                <small>Call Us Phone</small>
                <strong>(+91) 98765 43210</strong>
              </span>
            </a>

            <Button href="#contact">Get In Touch</Button>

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
          {[
            { label: "Home", href: "#home" },
            { label: "About Us", href: "#about" },
            { label: "What We Do", href: "#what-we-do" },
            { label: "Browse by Space", href: "#spaces" },
            { label: "Our Expertise", href: "#expertise" },
            { label: "Featured Products", href: "#products" },
            { label: "Stories & Inspiration", href: "#stories" },
            { label: "Contact", href: "#contact" }
          ].map((item) => (
            <li key={item.label}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="offcanvas-footer">
          <p>
            Call Us: <strong>(+91) 98765 43210</strong>
          </p>
          <Button href="#contact" onClick={() => setMenuOpen(false)}>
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
