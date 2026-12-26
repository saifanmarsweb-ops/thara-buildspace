import Image from "next/image";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.994 12.005c0-6.627-5.367-11.994-11.994-11.994S.006 5.378.006 12.005c0 4.882 2.915 9.084 6.748 10.958-.093-.929-.176-2.355.037-3.372.194-.838 1.25-5.322 1.25-5.322s-.319-.638-.319-1.581c0-1.482.859-2.589 1.926-2.589.908 0 1.347.682 1.347 1.499 0 .913-.58 2.281-.879 3.548-.25 1.06.531 1.924 1.577 1.924 1.894 0 3.35-1.997 3.35-4.88 0-2.55-1.833-4.334-4.45-4.334-3.032 0-4.813 2.274-4.813 4.62 0 .915.352 1.896.792 2.43.087.105.1.198.074.305-.081.337-.267 1.081-.303 1.231-.048.199-.157.241-.362.146-1.35-.628-2.194-2.603-2.194-4.187 0-3.408 2.476-6.538 7.138-6.538 3.747 0 6.66 2.67 6.66 6.234 0 3.719-2.343 6.711-5.595 6.711-1.093 0-2.121-.568-2.473-1.24l-.672 2.564c-.243.936-.9 2.107-1.342 2.82 1.01.312 2.084.482 3.2.482 6.627 0 11.994-5.367 11.994-11.994z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

const socials = [
  { name: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { name: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { name: "Twitter", href: "https://x.com", Icon: TwitterIcon },
  { name: "Pinterest", href: "https://pinterest.com", Icon: PinterestIcon }
];

export default function Footer() {
  return (
    <footer className="struxora-footer-wrapper" id="contact">
      {/* CTA Band — Let's Create Something Extraordinary. */}
      <div className="container">
        <div className="struxora-cta-banner">
          <Image
            src="https://framerusercontent.com/images/cEE0CbQ37pyfkmzFois0bxgTt14.jpg?width=2400&height=1500"
            alt="Architectural interior space designed by Thara Buildspace"
            fill
            sizes="100vw"
            unoptimized
          />
          <div className="struxora-cta-scrim" />

          <div className="struxora-cta-content">
            <h2 className="struxora-cta-title">
              Let&rsquo;s Create Something Extraordinary.
            </h2>
            <p className="struxora-cta-text">
              Have a space in mind? We&rsquo;d love to hear about your vision
              and explore how we can bring it to life.
            </p>
            <div className="struxora-cta-buttons">
              <a href="mailto:hello@tharabuildspace.com" className="btn-gold">
                Start a Project
              </a>
              <a href="tel:+919876543210" className="btn-cta-light-outline">
                Contact Our Studio
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Light-Theme Footer */}
      <div className="struxora-footer">
        <div className="container">
          <div className="struxora-footer-grid">
            <div className="struxora-footer-brand">
              <a href="#home" className="footer-logo-lockup">
                <img
                  src="/images/thara-logo.png"
                  alt="Thara Buildspace Interior Design"
                />
                <span>
                  <strong>THARA BUILDSPACE</strong>
                  <small>INTERIOR DESIGN</small>
                </span>
              </a>
              <h3 className="footer-tagline">Spaces Designed to Inspire.</h3>
              <p className="footer-bio">
                We create meaningful interiors through thoughtful architecture,
                timeless aesthetics, and purposeful design.
              </p>

              <div className="footer-social-icons" aria-label="Social media">
                {socials.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label={name}
                    title={name}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="struxora-footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#our-services">Services</a></li>
                <li><a href="#spaces">Spaces</a></li>
                <li><a href="#expertise">Expertise</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#stories">Journal</a></li>
              </ul>
            </div>

            <div className="struxora-footer-col">
              <h4>Contact</h4>
              <ul>
                <li>
                  <a className="footer-contact-link" href="mailto:hello@tharabuildspace.com">
                    <EmailIcon />
                    <span>hello@tharabuildspace.com</span>
                  </a>
                </li>
                <li>
                  <a className="footer-contact-link" href="tel:+919876543210">
                    <PhoneIcon />
                    <span>(+91) 98765 43210</span>
                  </a>
                </li>
                <li>Hyderabad, Telangana, India</li>
              </ul>
            </div>

            <div className="struxora-footer-col footer-map-col">
              <h4>Find Our Studio</h4>
              <div className="footer-map-frame">
                <iframe
                  title="Thara Buildspace Studio Location"
                  src="https://maps.google.com/maps?q=Hyderabad,+Telangana,+India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="struxora-footer-bottom">
            <p>&copy; {new Date().getFullYear()} Thara Buildspace. All rights reserved.</p>
            <div className="footer-legal">
              <a href="#contact">Privacy Policy</a>
              <a href="#contact">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
