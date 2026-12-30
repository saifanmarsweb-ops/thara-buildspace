"use client";

import { usePathname } from "next/navigation";

const navigationItems = [
  {
    label: "Home",
    href: "/"
  },
  {
    label: "About",
    href: "#"
  },
  {
    label: "Spaces",
    href: "#spaces",
    items: [
      { label: "Living Room", href: "#living-room" },
      { label: "Bedroom", href: "#spaces" },
      { label: "Dining", href: "#spaces" },
      { label: "Home Office", href: "#spaces" }
    ]
  },
  {
    label: "Expertise",
    href: "#expertise",
    items: [
      { label: "Interior Architecture", href: "#interior-architecture" },
      { label: "Residential Design", href: "#expertise" },
      { label: "Commercial Interiors", href: "#expertise" },
      { label: "Renovation & Remodeling", href: "#expertise" }
    ]
  },
  {
    label: "Products",
    href: "#products"
  },
  {
    label: "Journal",
    href: "#stories"
  }
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="main-nav" aria-label="Primary Navigation">
      <ul className="nav-list">
        {navigationItems.map(({ label, href, items }) => (
          <li className={items ? "has-dropdown" : undefined} key={label}>
            <a
              className={
                href === "/"
                  ? pathname === "/" ? "active" : undefined
                  : pathname === href ? "active" : undefined
              }
              href={href}
            >
              {label}
              {items && (
                <span className="chevron" aria-hidden="true">
                  &#8964;
                </span>
              )}
            </a>
            {items && (
              <ul className="dropdown">
                {items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
