"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const homeStats = [
  { value: 260, suffix: "+", label: "Successful Projects Delivered" },
  { value: 12, suffix: "+", label: "Years of Design Excellence" },
  { value: 98, suffix: "%", label: "Client Satisfaction Rate" },
  { value: 35, suffix: "+", label: "Master Craftsmen & Architects" }
];

function AnimatedNumber({ value, suffix = "" }) {
  const [shown, setShown] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 1400;
        const started = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - started) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setShown(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {shown}
      <em className="ab2-stat-suffix">{suffix}</em>
    </span>
  );
}

export default function ByTheNumbersSection() {
  return (
    <section className="ab2-numbers" aria-labelledby="ab2-numbers-title">
      <div className="container">
        <div className="ab2-numbers-card">
          <Image
            src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=85"
            alt="Minimalist sideboard and architectural interior"
            fill
            sizes="100vw"
            unoptimized
          />
          <div className="ab2-numbers-scrim" />

          <div className="ab2-numbers-top">
            <span className="ab2-kicker ab2-kicker-white">
              04 &mdash; BY THE NUMBERS
            </span>
            <h2 id="ab2-numbers-title">
              Twelve Years of Doing Things
              <br />
              <span className="text-gold">the Slow, Careful Way.</span>
            </h2>
          </div>

          <div className="ab2-numbers-row">
            {homeStats.map((stat) => (
              <div className="ab2-number-item" key={stat.label}>
                <strong>
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
