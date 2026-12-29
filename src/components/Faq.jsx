import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "../data/content";
import SectionHeading from "./SectionHeading";

// Accordion FAQ block with one open question at a time
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-box">
      <SectionHeading
        label={SITE.faqSection.label}
        title={SITE.faqSection.heading}
        className="faq-head"
      />
      <div style={{ marginTop: "0.75rem" }}>
        {SITE.faq.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="faq-item">
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                <span>{item.q}</span>
                <span className={`faq-plus ${isOpen ? "open" : ""}`} aria-hidden="true">
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <p style={{ color: "var(--ink-soft)", fontSize: "0.9rem", paddingBottom: "0.9rem", lineHeight: 1.55 }}>
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
