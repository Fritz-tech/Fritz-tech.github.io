import { SITE } from "../data/content";
import SocialIcons from "./SocialIcons";
import WhatsAppButton from "./WhatsAppButton";

// Full-bleed dark footer with orange accent headline, CTAs, and desktop reply pill
export default function Footer() {
  const parts = String(SITE.footer.headline).split(/\*([^*]+)\*/g);

  return (
    <footer id="footer" className="page-section footer-section">
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />

      <div className="section-label" style={{ position: "relative", zIndex: 1 }}>
        {SITE.footer.label}
      </div>

      <h2 className="footer-headline">
        {parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part))}
      </h2>

      <p style={{ color: "rgba(255,255,255,0.75)", position: "relative", zIndex: 1 }}>
        {SITE.footer.ctaBand}
      </p>

      <div className="footer-actions">
        <a href={SITE.footer.button.target} className="btn-primary">
          {SITE.footer.button.label}
        </a>
        <WhatsAppButton label={SITE.whatsapp.display} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <SocialIcons />
      </div>

      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", opacity: 0.65, position: "relative", zIndex: 1 }}>
        {SITE.footer.copyright}
      </p>

      <div className="reply-pill-desktop">
        <span className="pulse-dot green" aria-hidden="true" />
        <span>{SITE.footer.replyPill}</span>
      </div>
    </footer>
  );
}
