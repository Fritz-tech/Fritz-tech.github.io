import { SITE } from "../data/content";

// Infinite horizontal orange marquee strip of services
export default function Ticker() {
  const items = SITE.ticker;
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div className="ticker-strip" aria-label="Services">
      <div className="ticker-track">
        {doubled.map((word, idx) => (
          <span key={idx} className="ticker-item">
            {word} ✦
          </span>
        ))}
      </div>
    </div>
  );
}
