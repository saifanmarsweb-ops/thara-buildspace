export default function ContactMapSection() {
  return (
    <section
      className="ct-map-section"
      id="studio-map"
      aria-labelledby="ct-map-title"
    >
      <div className="container">
        <div className="ct-map-card">
          <iframe
            title="Thara Buildspace Studio Location Map"
            src="https://maps.google.com/maps?q=Hyderabad,+Telangana,+India&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, width: "100%", height: "100%", display: "block" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          <div className="ct-map-overlay-card">
            <span className="ct-map-kicker">STUDIO LOCATION</span>
            <h3 id="ct-map-title">Visit Our Design Studio</h3>
            <p>
              Hyderabad, Telangana, India
              <br />
              Mon – Sat: 10:00 AM – 7:00 PM
            </p>
            <a
              href="https://maps.google.com/?q=Hyderabad,+Telangana,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="ct-map-link"
            >
              <span>Get Directions</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
