import { useState, useEffect } from "react";
import { SITE } from "../data/content";

// Cycles through hero typingLines with a blinking cursor
export default function TypingLine() {
  const lines = SITE.hero.typingLines;
  const [lineIdx, setLineIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = lines[lineIdx] || "";
    let delay = deleting ? 32 : 55;

    if (!deleting && charCount === current.length) {
      delay = 1600;
    } else if (deleting && charCount === 0) {
      delay = 250;
    }

    const timer = setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount(charCount + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount(charCount - 1);
      } else {
        setDeleting(false);
        setLineIdx((lineIdx + 1) % lines.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, deleting, lineIdx, lines]);

  const text = (lines[lineIdx] || "").slice(0, charCount);

  return (
    <p className="typing-line" aria-live="polite">
      {text}
      <span className="typing-cursor" aria-hidden="true" />
    </p>
  );
}
