import { SITE } from "../data/content";
import { buildWhatsAppUrl } from "../utils/whatsapp";

// Inline green WhatsApp icon SVG used across buttons
export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.16L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm5.8 14.08c-.24.68-1.4 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-5-4.35-5.15-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.18 0 .44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

// Button that opens a pre-filled WhatsApp chat with the site owner
export default function WhatsAppButton({ label, message, className = "btn-whatsapp" }) {
  const url = buildWhatsAppUrl(SITE.whatsapp, message);
  return (
    <a href={url} target="_blank" rel="noreferrer" className={className}>
      <WhatsAppIcon />
      <span>{label || SITE.whatsapp.display}</span>
    </a>
  );
}
