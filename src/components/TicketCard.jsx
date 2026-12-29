import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Ticket-shaped review card hanging from a string with orange stub
export default function TicketCard({ review, index }) {
  const reduced = useReducedMotion();
  const stars = "★".repeat(review.stars || 5);
  const bg = index % 3 === 1 ? "var(--orange-soft)" : "var(--card)";

  return (
    <motion.article
      className="ticket-wrap"
      animate={reduced ? undefined : { rotate: index % 2 === 0 ? [-1.5, 1.5, -1.5] : [1.5, -1.5, 1.5] }}
      transition={reduced ? undefined : { duration: 4.2 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="ticket-string" aria-hidden="true" />
      <div className="ticket-card" style={{ background: bg }}>
        <div className="ticket-body">
          <div style={{ color: "var(--orange)", fontSize: "0.95rem", marginBottom: "0.45rem" }}>
            {stars}
          </div>
          <p style={{ fontSize: "0.94rem", lineHeight: 1.5 }}>"{review.text}"</p>
          <div style={{ marginTop: "0.85rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.92rem" }}>{review.name}</div>
            <div style={{ fontSize: "0.78rem", color: "var(--ink-soft)" }}>{review.role}</div>
          </div>
        </div>
        <div className="ticket-stub">
          <span>VERIFIED</span>
          <span>5.0 ★</span>
        </div>
      </div>
    </motion.article>
  );
}
