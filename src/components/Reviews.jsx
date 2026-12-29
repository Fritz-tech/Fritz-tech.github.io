import { useRef, useState, useEffect } from "react";
import { SITE } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import TicketCard from "./TicketCard";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Horizontal scrolling rail of hanging ticket review cards
export default function Reviews() {
  const trackRef = useRef(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      el.scrollLeft += 1;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
        el.scrollLeft = 0;
      }
    }, 30);
    return () => clearInterval(id);
  }, [reduced, paused]);

  return (
    <section id="reviews" className="page-section alt reviews-section">
      <Reveal style={{ textAlign: "center", padding: "0 1.25rem" }}>
        <SectionHeading
          label={SITE.reviewsSection.label}
          title={SITE.reviewsSection.heading}
          subtitle={SITE.reviewsSection.subtitle}
        />
      </Reveal>

      <div className="reviews-rail" aria-hidden="true" />

      <div
        ref={trackRef}
        className="reviews-track"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {SITE.reviews.map((rev, i) => (
          <TicketCard key={rev.name + i} review={rev} index={i} />
        ))}
      </div>
    </section>
  );
}
