// Builds a wa.me URL from SITE.whatsapp config and an optional custom message
export function buildWhatsAppUrl(whatsapp, customMessage) {
  const text = customMessage || whatsapp.defaultMessage || "";
  return `https://wa.me/${whatsapp.countryCode}${whatsapp.number}?text=${encodeURIComponent(text)}`;
}
