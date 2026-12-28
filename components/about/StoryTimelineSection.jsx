"use client";

import { useEffect, useRef, useState } from "react";

const story = [
  {
    year: "2014",
    title: "The first drafting desk",
    text: "Thara Buildspace begins with a focused design studio and our first full-home interior project, built around honest materials, natural light, and lasting craftsmanship."
  },
  {
    year: "2017",
    title: "In-house build team",
    text: "We expand beyond concepts by bringing skilled carpenters, site supervisors, and 3D visualization specialists in-house — keeping design intent intact through execution."
  },
  {
    year: "2020",
    title: "Commercial & landmark spaces",
    text: "Our studio steps into boutique offices, cafés, and luxury villas, earning repeat commissions through quiet word of mouth and on-time handovers."
  },
  {
    year: "2023",
    title: "Sustainable interiors",
    text: "Every specification shifts toward responsibly sourced timber, natural stone, low-VOC finishes, and energy-smart lighting designed for healthier everyday living."
  },
  {
    year: "Today",
    title: "260+ spaces shaped",
    text: "Over twelve years later, our commitment hasn't changed — thoughtful architecture, transparent execution, and interiors tailored to the people who live in them."
  }
];

export default function StoryTimelineSection() {
  const storyRef = useRef(null);
  const [activeStory, setActiveStory] = useState(0);
  const [storyProgress, setStoryProgress] = useState(0);

  useEffect(() => {
    const section = storyRef.current;
    if (!section) return;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rows = [...section.querySelectorAll(".ab2-tl-row")];
        if (!rows.length) return;

        const probeY = window.innerHeight * 0.45;
        let closestIdx = 0;
        let closestDist = Number.POSITIVE_INFINITY;

        rows.forEach((row, idx) => {
          const rect = row.getBoundingClientRect();
          const center = rect.top + rect.height * 0.5;
          const dist = Math.abs(center - probeY);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });
        setActiveStory(closestIdx);

        const list = section.querySelector(".ab2-tl-list");
        if (list) {
          const listRect = list.getBoundingClientRect();
          const start = window.innerHeight * 0.55 - listRect.top;
          const total = Math.max(listRect.height, 1);
          const pct = Math.max(0, Math.min(100, (start / total) * 100));
          setStoryProgress(pct);
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      className="ab2-story"
      id="ab2-story"
      ref={storyRef}
      aria-labelledby="ab2-story-title"
    >
      <div className="container ab2-story-layout">
        <aside className="ab2-story-left">
          <span className="ab2-kicker ab2-kicker-light">
            03 &mdash; OUR STORY
          </span>
          <h2 id="ab2-story-title">
            Twelve Years,
            <br />
            <span className="text-gold">One Obsession.</span>
          </h2>
          <p className="ab2-story-sub">
            From a single drafting studio to 260+ bespoke spaces delivered —
            crafted the same slow, careful way the entire time.
          </p>

          <div className="ab2-story-badge">
            <strong>
              260<span>+</span>
            </strong>
            <small>Projects delivered to date</small>
          </div>
        </aside>

        <div className="ab2-tl-list">
          <div className="ab2-tl-track" aria-hidden="true">
            <div
              className="ab2-tl-fill"
              style={{ height: `${storyProgress}%` }}
            />
          </div>

          {story.map((item, idx) => (
            <article
              className={`ab2-tl-row${idx <= activeStory ? " is-active" : ""}${
                idx === activeStory ? " is-current" : ""
              }`}
              key={item.year}
            >
              <span className="ab2-tl-dot" aria-hidden="true" />
              <time className="ab2-tl-year">{item.year}</time>
              <div className="ab2-tl-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
