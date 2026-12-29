// Renders a tiny orange mono label above a serif heading with *italic* accent
export default function SectionHeading({ label, title, subtitle, className = "" }) {
  const parts = String(title || "").split(/\*([^*]+)\*/g);

  return (
    <div className={className}>
      {label && <div className="section-label">{label}</div>}
      <h2 className="section-serif-title">
        {parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part))}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
