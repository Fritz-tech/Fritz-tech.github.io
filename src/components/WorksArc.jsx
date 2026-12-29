import { useState, useEffect } from "react";
import { SITE } from "../data/content";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";
import CategoryCard from "./CategoryCard";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Curved arc fan of category cards that drifts slowly and wraps around
export default function WorksArc({ onSelectCategory }) {
  const [ref, inView] = useInView(0.2);
  const reduced = useReducedMotion();
  const [shift, setShift] = useState(0);
  const [paused, setPaused] = useState(false);
  const categories = SITE.categories;
  const count = categories.length;

  useEffect(() => {
    if (reduced || paused || count <= 1) return;
    const id = setInterval(() => {
      setShift((s) => (s + 0.008) % count);
    }, 30);
    return () => clearInterval(id);
  }, [reduced, paused, count]);

  return (
    <section id="works" ref={ref} className="page-section works-section">
      <div className="works-arc-stage">
        {categories.map((cat, idx) => {
          let offset = idx - shift;
          while (offset > count / 2) offset -= count;
          while (offset < -count / 2) offset += count;
          return (
            <CategoryCard
              key={cat.id}
              category={cat}
              offset={offset}
              inView={inView}
              reduced={reduced}
              onSelect={onSelectCategory}
              onHoverChange={setPaused}
            />
          );
        })}
      </div>

      <Reveal className="works-heading-block">
        <SectionHeading
          label={SITE.worksSection.label}
          title={SITE.worksSection.title}
          subtitle={SITE.worksSection.subtitle}
        />
      </Reveal>
    </section>
  );
}
