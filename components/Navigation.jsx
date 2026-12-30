"use client";

import { usePathname } from "next/navigation";

export const megaServices = [
  {
    num: "01",
    title: "Architecture & Building Design",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=480&q=80"
  },
  {
    num: "02",
    title: "Residential Interior Design",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=480&q=80"
  },
  {
    num: "03",
    title: "Commercial Interior Design",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=480&q=80"
  },
  {
    num: "04",
    title: "Commercial Space Consulting",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=480&q=80"
  },
  {
    num: "05",
    title: "Space Planning & Management",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=480&q=80"
  },
  {
    num: "06",
    title: "Turnkey Project Execution",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=480&q=80"
  },
  {
    num: "07",
    title: "Renovation & Remodelling",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=480&q=80"
  },
  {
    num: "08",
    title: "Property Advisory & Development Consulting",
    href: "/#our-services",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=480&q=80"
  }
];

const navigationItems = [
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#our-services", mega: true },
  { label: "Portfolio", href: "/#spaces" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQs", href: "/#faq" },
  // { label: "Contact Us", href: "/#enquiry" }
];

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

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="main-nav" aria-label="Primary Navigation">
      <ul className="nav-list">
        {navigationItems.map(({ label, href, mega }) => (
          <li className={mega ? "has-mega" : undefined} key={label}>
            <a
              className={pathname === href ? "active" : undefined}
              href={href}
            >
              <span>{label}</span>
              {mega && <ThinChevron />}
            </a>

            {mega && (
              <div className="mega-menu" role="region" aria-label="Our Services menu">
                <div className="container">
                  <div className="mega-menu-head">
                    <span className="mega-kicker">OUR SERVICES</span>
                    <a href="/#our-services" className="mega-view-all">
                      Explore All Services &#8599;
                    </a>
                  </div>

                  <div className="mega-grid">
                    {megaServices.map((service) => (
                      <a
                        key={service.num}
                        href={service.href}
                        className="mega-card"
                      >
                        <div className="mega-thumb">
                          <img src={service.image} alt={service.title} />
                        </div>
                        <div className="mega-meta">
                          <span className="mega-num">{service.num}</span>
                          <strong>{service.title}</strong>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
