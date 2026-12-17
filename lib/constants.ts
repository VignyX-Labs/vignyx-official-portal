export const WHATSAPP_NUMBER = "919515585898";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vignyx.com";

export const CONTACT_EMAIL = "vignyx.labs@gmail.com";

// Registered business name — shown in the footer, legal pages and schema.
export const COMPANY_NAME = "VignyX Labs";
export const COMPANY_LOCATION = "Tirupati, Andhra Pradesh, India";

export const INSTAGRAM_HANDLE = "@vignyx.in";
export const INSTAGRAM_URL = "https://instagram.com/vignyx.in";

export function whatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
