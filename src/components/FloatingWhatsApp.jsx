import { SITE } from "../data/content";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppButton";

// Fixed bottom-right WhatsApp button hidden while overlays are open
export default function FloatingWhatsApp({ hidden }) {
  if (hidden) return null;
  const url = buildWhatsAppUrl(SITE.whatsapp);

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="floating-wa"
      aria-label={`Chat on WhatsApp ${SITE.whatsapp.display}`}
      title={`WhatsApp ${SITE.whatsapp.display}`}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
