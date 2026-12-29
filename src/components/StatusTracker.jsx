import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Cycles through live project status steps and shows the availability pill
export default function StatusTracker() {
  const steps = SITE.hero.statusSteps;
  const reduced = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (reduced || steps.length <= 1) return;
    const id = setInterval(() => setStepIdx((i) => (i + 1) % steps.length), 2500);
    return () => clearInterval(id);
  }, [reduced, steps.length]);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.65rem" }}>
      <div className="availability-pill">
        <span className="pulse-dot" aria-hidden="true" />
        <span>{SITE.hero.availability}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={steps[stepIdx]}
          className="status-card"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="status-dot" aria-hidden="true" />
          <span>{steps[stepIdx]}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
