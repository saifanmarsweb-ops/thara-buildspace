function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.4 1.4 2.8 2.8 3.6.7.4 1.2.5 1.8.2l.8-.5 1.4 1.4-.4.9c-.4.7-1.4 1.1-2.5.8-2-.5-3.9-2-5.1-3.9-.6-1-1-2.2-.6-3.1.2-.5.8-.9 1.3-.9l.5 1.5z" strokeWidth="1.8" />
    </svg>
  );
}

export const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100077862278842",
    Icon: FacebookIcon
  },
  {
    name: "Instagram",
    href: "#",
    Icon: InstagramIcon
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/skillsand-sketches-277342230/",
    Icon: LinkedInIcon
  },
  {
    name: "Twitter",
    href: "https://twitter.com/SketchesSkills",
    Icon: TwitterIcon
  },
  {
    name: "YouTube",
    href: "https://arcmaxarchitect.com/portfolio/best-resort-designer-and-architect-india",
    Icon: YouTubeIcon
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/917022664007?text=Hello%20Thara%20BuildSpace%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    Icon: WhatsAppIcon
  }
];

export default function SocialLinks({ className = "footer-social-icons", itemClass = "footer-social-btn" }) {
  return (
    <div className={className} aria-label="Social media">
      {socialLinks.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${itemClass} is-${name.toLowerCase()}`}
          aria-label={name}
          title={name}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
