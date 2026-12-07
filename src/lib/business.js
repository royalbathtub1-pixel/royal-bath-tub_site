// Centralized business configuration for Royal Bath Tub.
// Single source of truth used across the storefront, WhatsApp ordering, and structured data.

export const BUSINESS = {
  name: "Royal Bath Tub",
  legalName: "ROYAL BATH TUB",
  city: "Lahore",
  region: "Punjab",
  country: "Pakistan",
  postalCode: "54700",
  factoryAddress: "Bedian Road, Dera Chahal, Lahore, Punjab, Pakistan",
  shortAddress: "Bedian Road, Dera Chahal, Lahore",
  foundedYear: "2009",
  hours: "Mon–Sat, 10:00–20:00 (Sun closed)",
  telephone: "+92 339 4777477",
  whatsapp: "+92 339 4777477",
  whatsappUrl: "https://wa.me/923394777477",
  googleMapsUrl: "https://maps.app.goo.gl/RSd4JnSkTMPM3vcd6",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1939.8078491875337!2d74.46777054550996!3d31.441798187444963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391909a93ab20d7b%3A0x5ae58f0d8a6baa09!2sRoyal%20Bath%20Tub!5e1!3m2!1sen!2s!4v1796310450366!5m2!1sen!2s",
  geo: {
    latitude: 31.441798187444963,
    longitude: 74.46777054550996,
  },
  social: {
    instagram: "https://www.instagram.com/royalbathtub1/",
    facebook: "https://www.facebook.com/royalbathtub",
  },
  verified: {
    whatsapp: true,
  },
  advanceRate: 0.5,
  sheetThickness: "3 mm",
  deliveryDays: "20 working days",
  woodenCrateFee: 6000,
  warranty: "2-year warranty, excluding the motor",
  deliveryPolicy:
    "20 working days total delivery time across Pakistan. Delivery charges are separate and depend on your delivery address. Shipments outside Lahore require wooden-crate packaging at an additional PKR 6,000 packaging charge.",
  cancellationPolicy:
    "All bathtubs and Jacuzzis are made to order; Royal Bath Tub does not maintain ready stock. Cancellation may be requested only before manufacturing begins. Once manufacturing starts, the order cannot be cancelled or returned. Confirmed manufacturing defects are handled through repair.",
  installationPolicy: "Royal Bath Tub does not provide installation services.",
  showroomPolicy: "Factory-direct manufacturer in Lahore. No showroom or display centre.",
};

export const WHATSAPP_NUMBER = BUSINESS.whatsapp;
export const WHATSAPP_DIGITS = BUSINESS.whatsapp.replace(/[^\d]/g, "");
export const TELEPHONE_NUMBER = BUSINESS.telephone;
export const TELEPHONE_HREF = `tel:${BUSINESS.telephone.replace(/[^\d+]/g, "")}`;
export const WHATSAPP_VERIFIED = Boolean(BUSINESS.verified?.whatsapp);

export const waLink = (message) =>
  `${BUSINESS.whatsappUrl}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

// Published origin for absolute URLs (sitemap, canonical).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://www.royalbathtub.com").replace(/\/+$/, "");
