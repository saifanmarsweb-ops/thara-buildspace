"use client";

import { useState } from "react";

const contactCards = [
  {
    id: "phone",
    label: "Call Us",
    value: "(+91) 98765 43210",
    sub: "Mon – Sat, 10:00 AM – 7:00 PM",
    href: "tel:+919876543210",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    )
  },
  {
    id: "email",
    label: "Email Studio",
    value: "hello@tharabuildspace.com",
    sub: "We respond within 24 hours",
    href: "mailto:hello@tharabuildspace.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    )
  },
  {
    id: "studio",
    label: "Visit Studio",
    value: "Hyderabad, Telangana",
    sub: "India · By appointment & walk-in",
    href: "#studio-map",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    )
  },
  {
    id: "hours",
    label: "Studio Hours",
    value: "Mon – Sat · 10 AM – 7 PM",
    sub: "Sunday: Private consultations only",
    href: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    )
  }
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  projectType: "Residential Interior",
  areaSize: "1,000 – 2,000 sq. ft.",
  city: "",
  message: ""
};

export default function ContactMainSection() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="ct-main" aria-labelledby="ct-main-title">
      <div className="container ct-main-grid">
        {/* Left Info Column */}
        <div className="ct-info">
          <div className="section-badge">
            <span className="dot" />
            GET IN TOUCH
          </div>

          <h2 id="ct-main-title" className="ct-section-title">
            Let&rsquo;s Talk About{" "}
            <span className="text-gold">Your Space</span>
          </h2>

          <p className="ct-lead">
            Whether you&rsquo;re planning a luxury residence, a modern office,
            or a complete renovation, share your vision with us and our design
            team will schedule a tailored consultation.
          </p>

          <div className="ct-cards">
            {contactCards.map((card) => {
              const content = (
                <>
                  <span className="ct-card-icon">{card.icon}</span>
                  <span className="ct-card-body">
                    <small>{card.label}</small>
                    <strong>{card.value}</strong>
                    <span>{card.sub}</span>
                  </span>
                </>
              );

              return card.href ? (
                <a className="ct-card" href={card.href} key={card.id}>
                  {content}
                </a>
              ) : (
                <div className="ct-card" key={card.id}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Inquiry Form Card */}
        <div className="ct-form-card">
          {submitted ? (
            <div className="ct-success" role="status">
              <span className="ct-success-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <h3>Thank you, {form.name || "there"}!</h3>
              <p>
                We&rsquo;ve received your inquiry for{" "}
                <strong>{form.projectType}</strong>. Our design team will reach
                out within 24 hours to arrange your consultation.
              </p>
              <button
                type="button"
                className="btn-gold"
                onClick={() => {
                  setForm(initialForm);
                  setSubmitted(false);
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <>
              <div className="ct-form-header">
                <h3>Start a Project</h3>
                <p>Tell us a little about your space and timeline.</p>
              </div>

              <form className="ct-form" onSubmit={handleSubmit}>
                <div className="ct-field-row">
                  <label className="ct-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g., Arjun Reddy"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </label>

                  <label className="ct-field">
                    <span>Phone Number *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="ct-field-row">
                  <label className="ct-field">
                    <span>Email Address *</span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </label>

                  <label className="ct-field">
                    <span>City / Location</span>
                    <input
                      type="text"
                      name="city"
                      placeholder="Hyderabad, Bengaluru..."
                      value={form.city}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="ct-field-row">
                  <label className="ct-field">
                    <span>Project Type</span>
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                    >
                      <option>Residential Interior</option>
                      <option>Commercial / Office Interior</option>
                      <option>Full Home Renovation</option>
                      <option>Modular Kitchen &amp; Joinery</option>
                      <option>3D Design &amp; Consultation</option>
                    </select>
                  </label>

                  <label className="ct-field">
                    <span>Property Size / Area</span>
                    <select
                      name="areaSize"
                      value={form.areaSize}
                      onChange={handleChange}
                    >
                      <option>Under 1,000 sq. ft.</option>
                      <option>1,000 – 2,000 sq. ft.</option>
                      <option>2,000 – 3,500 sq. ft.</option>
                      <option>3,500+ sq. ft.</option>
                    </select>
                  </label>
                </div>

                <label className="ct-field">
                  <span>Project Details *</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your carpet area, preferred style, timeline, or any specific goals..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </label>

                <div className="ct-form-footer">
                  <button type="submit" className="btn-outline-pill btn-outline-dark ct-submit-btn">
                    <span>Send Inquiry</span>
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
                  </button>
                  <small className="ct-dnd-note">
                    By submitting this form, you authorize Thara Buildspace to
                    contact you via call, SMS, or WhatsApp regarding your
                    inquiry &mdash; overriding any DND / NDNC registration.
                  </small>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
