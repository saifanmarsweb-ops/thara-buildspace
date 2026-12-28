import Image from "next/image";

export default function TeamSection() {
  return (
    <section className="ab2-team" id="team" aria-labelledby="ab2-team-title">
      <div className="container ab2-team-layout">
        <div className="ab2-team-left">
          <div>
            <div className="ab2-team-label-row">
              <span className="ab2-team-rule" aria-hidden="true" />
              <span className="ab2-team-badge">OUR TEAM</span>
            </div>
            <h2 id="ab2-team-title">
              People Behind
              <br />
              <span className="text-gold">the Spaces</span>
            </h2>
            <p>
              A multidisciplinary team of architects, designers, and strategic
              thinkers, brought together by a shared passion for meaningful
              spaces.
            </p>
          </div>

          <a href="#contact" className="ab2-team-link">
            <span>MEET THE TEAM</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>

        <div className="ab2-team-bento">
          {/* Tall Left Portrait */}
          <article className="ab2-member ab2-member-tall">
            <Image
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=84"
              alt="Alexander Bennett"
              fill
              sizes="(max-width: 900px) 100vw, 35vw"
              unoptimized
            />
            <div className="ab2-member-scrim" />
            <div className="ab2-member-info is-light">
              <h3>Alexander Bennett</h3>
              <p>Founding Partner &amp; Principal Architect</p>
            </div>
          </article>

          {/* Right Top Wide Landscape */}
          <article className="ab2-member ab2-member-wide">
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=84"
              alt="Sophie Laurent"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              unoptimized
            />
            <div className="ab2-member-scrim-soft" />
            <div className="ab2-member-info is-right">
              <h3>Sophie Laurent</h3>
              <p>Senior Interior Designer</p>
            </div>
          </article>

          {/* Right Bottom Left */}
          <article className="ab2-member ab2-member-sub">
            <Image
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=84"
              alt="Oliver Hayes"
              fill
              sizes="(max-width: 900px) 50vw, 22vw"
              unoptimized
            />
            <div className="ab2-member-scrim" />
            <div className="ab2-member-info is-light">
              <h3>Oliver Hayes</h3>
              <p>Director of Projects</p>
            </div>
          </article>

          {/* Right Bottom Right */}
          <article className="ab2-member ab2-member-sub">
            <Image
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=84"
              alt="Isabella Moon"
              fill
              sizes="(max-width: 900px) 50vw, 22vw"
              unoptimized
            />
            <div className="ab2-member-scrim" />
            <div className="ab2-member-info is-light">
              <h3>Isabella Moon</h3>
              <p>Design Strategist</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
