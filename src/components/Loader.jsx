import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Full-screen 1.2s route-dot loader that slides up to reveal the portfolio
export default function Loader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(!reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }
    const id = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(id);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-screen"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loader-track" aria-hidden="true">
            <div className="loader-dashed" />
            <span className="loader-dot" />
          </div>
          <p className="loader-text">{SITE.loader.text}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
