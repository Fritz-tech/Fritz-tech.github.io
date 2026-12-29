import { useState, useEffect } from "react";
import { Code2, Film, Video, BookOpen } from "lucide-react";
import { SITE } from "../data/content";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";
import SocialIcons from "./SocialIcons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const ICONS = { code: Code2, film: Film, video: Video, book: BookOpen };

// Stitched binder About card with count-up stats, 4 mini cards, and socials
export default function About() {
  const [ref, inView] = useInView(0.25);
  const reduced = useReducedMotion();
  const [counts, setCounts] = useState(() => SITE.about.stats.map(() => 0));

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setCounts(SITE.about.stats.map((s) => s.value));
      return;
    }
    const start = performance.now();
    const duration = 1200;
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCounts(SITE.about.stats.map((s) => Math.round(s.value * eased)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced]);

  return (
    <section id="about" ref={ref} className="page-section alt">
      <Reveal className="binder-card">
        <div className="binder-ring-strip" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => <span key={i} className="binder-hole" />)}
        </div>

        <div className="about-top">
          <img src={SITE.owner.aboutPhoto || SITE.owner.photo} alt={SITE.owner.name} className="about-photo" loading="lazy" />
          <div>
            <SectionHeading label={SITE.about.label} title={SITE.about.heading} />
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.55, marginTop: "0.55rem" }}>
              {SITE.about.bio}
            </p>
          </div>
        </div>

        {SITE.about.stats.length > 0 && <div className="stats-row">
          {SITE.about.stats.map((s, idx) => (
            <div key={s.label}>
              <div className="stat-num">{counts[idx]}{s.suffix}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>}

        <div className="mini-cards-grid">
          {SITE.about.miniCards.map((card) => {
            const Icon = ICONS[card.icon] || Code2;
            return (
              <div key={card.title} className="mini-card">
                <span className="mini-icon-box" aria-hidden="true"><Icon size={20} /></span>
                <div>
                  <h3 style={{ fontSize: "0.98rem", fontWeight: 700 }}>{card.title}</h3>
                  <p style={{ fontSize: "0.84rem", color: "var(--ink-soft)", marginTop: "0.2rem" }}>{card.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <SocialIcons />
      </Reveal>
    </section>
  );
}
