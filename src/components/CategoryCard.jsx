import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Single category card positioned along the Works arc
export default function CategoryCard({
  category,
  offset,
  inView,
  reduced,
  onSelect,
  onHoverChange,
}) {
  const angle = offset * 11;
  const x = offset * 175;
  const y = Math.pow(Math.abs(offset), 1.6) * 26;
  // Solid cards; only fade at the far edge, where a card wraps to the other side
  const opacity = Math.min(1, Math.max(0, (2 - Math.abs(offset)) / 0.35));

  return (
    <motion.button
      type="button"
      layoutId={`cat-${category.id}`}
      className="category-card"
      style={{ zIndex: Math.round(20 - Math.abs(offset) * 4) }}
      initial={{ opacity: 0, scale: 0.85, y: 50 }}
      animate={
        inView
          ? { opacity, x, y, rotate: angle, scale: 1 }
          : { opacity: 0, scale: 0.85, y: 50 }
      }
      whileHover={{ scale: 1.04, rotate: 0, y: y - 14, zIndex: 30 }}
      transition={{ duration: reduced ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(category.id)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      aria-label={`Open ${category.title}`}
    >
      <img src={category.cover} alt={category.title} loading="lazy" />
      <span className="category-arrow" aria-hidden="true">
        <ArrowUpRight size={16} />
      </span>
      <span className="category-pill">{category.title}</span>
    </motion.button>
  );
}
