import Image from "next/image";

export default function CraftsmanshipSection() {
  return (
    <section
      className="struxora-craft-section"
      id="craftsmanship"
      aria-labelledby="craft-title"
    >
      <div className="container">
        <div className="struxora-craft-card">
          <Image
            src="https://framerusercontent.com/images/g5AS5QKLHDowovi7vXIzM8mfOWk.jpg?width=2400&height=1600"
            alt="Architectural interior craftsmanship and detailing"
            fill
            sizes="100vw"
            unoptimized
          />
          <div className="struxora-craft-scrim" />

          <div className="struxora-craft-content">
            <div className="struxora-craft-badge">
              <span className="dot" />
              <span>Craftsmanship</span>
            </div>

            <h2 className="struxora-craft-title" id="craft-title">
              Every Detail Matters.
            </h2>

            <p className="struxora-craft-text">
              From the first architectural sketch to the final finishing touch,
              we believe the smallest details create the biggest difference.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
