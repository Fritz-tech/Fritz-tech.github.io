import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Renders large floating display words alternating ink and orange
export default function SideWords({ words, side }) {
  const reduced = useReducedMotion();

  return (
    <div className={`side-words-group side-words-${side}`}>
      {words.map((word, idx) => {
        const isOrange = (idx + (side === "right" ? 1 : 0)) % 2 === 1;
        return (
          <motion.span
            key={word}
            className={`side-word ${isOrange ? "orange" : "ink"}`}
            animate={reduced ? undefined : { y: [0, idx % 2 === 0 ? -8 : 8, 0] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.8 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }
            }
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}
