"use client";

import { useState } from "react";

const servicesList = [
  "Architecture & Building Design",
  "Residential Interior Design",
  "Commercial Interior Design",
  "Commercial Space Consulting",
  "Space Planning & Management",
  "Turnkey Project Execution",
  "Renovation & Remodelling",
  "Property Advisory & Development Consulting"
];

const contactDetails = [
  {
    id: "phone",
    label: "Call us",
    value: "+91 70226 64007",
    href: "tel:+917022664007",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    )
  },
  {
    id: "email",
    label: "Email",
    value: "info@tharabuildspace.com",
    href: "mailto:info@tharabuildspace.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    )
  },
  {
    id: "location",
    label: "Visit / Location",
    value: "9, BK Villa, Kadugodi, Bengaluru, Karnataka, India",
    href: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    )
  },
  {
    id: "website",
    label: "Website",
    value: "www.tharabuildspace.com",
    href: "https://www.tharabuildspace.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    )
  }
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  location: "",
  area: "",
  budget: "",
  message: ""
};

export default function HomeContactSection() {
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
    <section
      className="hct-section"
      id="enquiry"
      aria-labelledby="hct-title"
    >
      <div className="hct-bg-overlay" aria-hidden="true" />
      <div className="container hct-container">
        <div className="hct-grid">
          {/* Left Consultation Column */}
          <div className="hct-left">
            <div className="section-badge">
              <span className="dot" />
              CONTACT THARA BUILDSPACE
            </div>

            <h2 className="hct-title" id="hct-title">
              Let&rsquo;s build something
              <br />
              <span className="text-gold">exceptional together.</span>
            </h2>

            <p className="hct-lead">
              Your vision. Our expertise. One conversation away. Tell us what
              you have in mind and let&rsquo;s explore the possibilities.
            </p>

            <div className="hct-subblock">
              <h3>Book your design consultation</h3>
              <p>
                We listen to your ideas, understand your requirements and help
                you explore the right design and space solutions.
              </p>
            </div>

            <div className="hct-info-list">
              {contactDetails.map((item) => {
                const inner = (
                  <>
                    <span className="hct-info-icon">{item.icon}</span>
                    <span className="hct-info-body">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    className="hct-info-row"
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.id} className="hct-info-row">
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="hct-wa-wrap">
              <a
                href="https://wa.me/917022664007?text=Hello%20Thara%20BuildSpace%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                WhatsApp Us &#8599;
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="hct-form-card">
            {submitted ? (
              <div className="hct-success" role="status">
                <span className="hct-success-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <h3>Thank you, {form.name || "there"}!</h3>
                <p>
                  We&rsquo;ve received your enquiry
                  {form.service ? (
                    <>
                      {" "}
                      for <strong>{form.service}</strong>
                    </>
                  ) : null}
                  . Our team will get back to you shortly to schedule your
                  consultation.
                </p>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="hct-form" onSubmit={handleSubmit}>
                <div className="hct-row-2">
                  <label className="hct-field">
                    <span>Full name *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="hct-field">
                    <span>Phone number *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 70226 64007"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="hct-row-2">
                  <label className="hct-field">
                    <span>Email address</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="hct-field">
                    <span>Service required</span>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">Choose a service</option>
                      {servicesList.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="hct-row-2">
                  <label className="hct-field">
                    <span>Project location</span>
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g. Whitefield, Bengaluru"
                      value={form.location}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="hct-field">
                    <span>Approximate project area</span>
                    <input
                      type="text"
                      name="area"
                      placeholder="e.g. 1,500 sq. ft."
                      value={form.area}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <label className="hct-field">
                  <span>Estimated budget (optional)</span>
                  <input
                    type="text"
                    name="budget"
                    placeholder="Your approximate budget"
                    value={form.budget}
                    onChange={handleChange}
                  />
                </label>

                <label className="hct-field">
                  <span>Tell us about your project *</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your vision, timeline, or any specific goals..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </label>

                <div className="hct-form-footer">
                  <button
                    type="submit"
                    className="btn-outline-pill btn-outline-dark hct-submit-btn"
                  >
                    <span>Submit Enquiry</span>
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
                  <small className="hct-note">
                    Your information will be used to respond to your enquiry. By
                    submitting, you agree to be contacted by Thara BuildSpace
                    regarding your project.
                  </small>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
