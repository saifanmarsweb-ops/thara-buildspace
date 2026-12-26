const navigationItems = [
  {
    label: "Home",
    href: "#home",
    active: true
  },
  {
    label: "Spaces",
    href: "#spaces",
    items: [
      { label: "Living Room", href: "#spaces" },
      { label: "Bedroom", href: "#spaces" },
      { label: "Dining", href: "#spaces" },
      { label: "Home Office", href: "#spaces" }
    ]
  },
  {
    label: "Expertise",
    href: "#expertise",
    items: [
      { label: "Interior Architecture", href: "#expertise" },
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
  },
  {
    label: "Contact",
    href: "#contact"
  }
];

export default function Navigation() {
  return (
    <nav className="main-nav" aria-label="Primary Navigation">
      <ul className="nav-list">
        {navigationItems.map(({ label, href, active, items }) => (
          <li className={items ? "has-dropdown" : undefined} key={label}>
            <a className={active ? "active" : undefined} href={href}>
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
