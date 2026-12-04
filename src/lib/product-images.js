// Centralized product-image system for Royal Bath Tub.
//
// Each mould's verified photography lives under public/images/products/*.webp
// and is served from /images/products/<Name>.webp.

// Consistent fallback placeholder if a slug has no verified photography.
export const PLACEHOLDER_IMAGE = "/images/editorial/placeholder.webp";

// Editorial atmosphere shots (not product-specific).
export const HERO_IMAGE = "/images/editorial/hero.webp";
export const WORKSHOP_IMAGE = "/images/editorial/workshop.webp";
export const JET_IMAGE = "/images/editorial/jet-detail.webp";

const PRODUCT_FILES = {
  victoria: "Victoria.webp",
  pearl: "Pearl.webp",
  swan: "Swan.webp",
  luna: "Luna.webp",
  "pearl-corner": "Pearl Corner.webp",
  "super-crown-corner": "Super Crown Corner.webp",
  "dream-corner": "Dream Corner.webp",
  "aqua-corner": "Aqua Corner.webp",
  "realto-corner": "Realto Corner.webp",
  "step-corner": "Step Corner.webp",
  "milano-corner": "Milano Corner.webp",
  "sigma-corner": "Sigma Corner.webp",
  "twin-corner": "Twin Corner.webp",
  "ferrari-corner": "Ferrari Corner.webp",
  "crown-corner": "Crown Corner.webp",
  "optra-corner": "Optra Corner.webp",
  "niagra-corner": "Niagra Corner.webp",
  "linton-classic-corner": "Linton Classic Corner.webp",
  "delta-corner": "Delta Corner.webp",
  "prestage-corner": "Prestage Corner.webp",
  sabrin: "Sabrin.webp",
  fiesta: "Fiesta.webp",
  elite: "Elite.webp",
  nova: "Nova.webp",
  aurora: "Aurora.webp",
  "mini-seater": "Mini Seater.webp",
  lira: "Lira.webp",
  diamond: "Diamond.webp",
  nexis: "Nexis.webp",
  imperial: "Imperial.webp",
  izza: "Izza.webp",
  aria: "Aria.webp",
};

export const PRODUCT_IMAGES = Object.fromEntries(
  Object.entries(PRODUCT_FILES).map(([slug, file]) => [
    slug,
    {
      src: `/images/products/${encodeURIComponent(file)}`,
      gallery: [],
      alt: `${file.replace(/\.webp$/i, "")} by Royal Bath Tub`,
      verified: true,
    },
  ]),
);

// Resolve a product's hero URL for designs.js / SEO JSON-LD.
export function productImage(slug) {
  return PRODUCT_IMAGES[slug]?.src || PLACEHOLDER_IMAGE;
}

// Resolve a product's visual from an optional override map or the local
// PRODUCT_IMAGES registry.
export function resolveProductImage(map, slug) {
  const entry = (map && map[slug]) || PRODUCT_IMAGES[slug];
  if (entry && entry.verified && entry.src) {
    return {
      src: entry.src,
      gallery: Array.isArray(entry.gallery) ? entry.gallery : [],
      alt: entry.alt || "",
      verified: true,
    };
  }
  return { src: PLACEHOLDER_IMAGE, gallery: [], alt: "", verified: false };
}
