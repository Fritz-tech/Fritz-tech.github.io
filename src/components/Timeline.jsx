import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Vertical process timeline with big orange numbers and scroll progress line
export default function Timeline() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 75%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" ref={ref} className="page-section">
      <Reveal style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
        <SectionHeading
          label={SITE.processSection.label}
          title={SITE.processSection.heading}
          subtitle={SITE.processSection.subtitle}
          className="timeline-head"
        />
      </Reveal>

      <div className="timeline-wrap">
        <div className="timeline-track" aria-hidden="true">
          <motion.div
            className="timeline-fill"
            style={{ height: reduced ? "100%" : height }}
          />
        </div>

        {SITE.process.map((step, i) => {
          const side = i % 2 === 0 ? "left" : "right";
          return (
            <motion.div
              key={step.title}
              className={`timeline-item ${side}`}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <span className="timeline-num">{i + 1}</span>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>{step.title}</h3>
                  <p style={{ fontSize: "0.86rem", color: "var(--ink-soft)", marginTop: "0.2rem" }}>
                    {step.text}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
