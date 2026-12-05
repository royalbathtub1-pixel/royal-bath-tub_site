import {
  HERO_IMAGE,
  JET_IMAGE,
  WORKSHOP_IMAGE,
  productImage,
} from "@/lib/product-images";
import { BUSINESS } from "@/lib/business";

export { HERO_IMAGE, JET_IMAGE, WORKSHOP_IMAGE };

// Canonical 32-model catalogue for Royal Bath Tub.
// Physical form (`collection`) is kept separate from functional capability (`isJacuzzi`).
// All Jacuzzi-capable models share a 4-jet base configuration, expandable by up to 2 extra jets (max 6).
const MODELS = [
  // 01 — Freestanding Bathtubs (4)
  { slug: "victoria", name: "Victoria", collection: "freestanding", size: "63 × 29", price: 231000, isJacuzzi: false, baseJets: 0, pillows: 0 },
  { slug: "pearl", name: "Pearl", collection: "freestanding", size: "29 × 68", price: 229900, isJacuzzi: false, baseJets: 0, pillows: 0 },
  { slug: "swan", name: "Swan", collection: "freestanding", size: "30 × 67", price: 229900, isJacuzzi: false, baseJets: 0, pillows: 0 },
  { slug: "luna", name: "Luna", collection: "freestanding", size: "36 × 71", price: 272800, isJacuzzi: true, baseJets: 4, pillows: 0 },

  // 02 — Corner Jacuzzi (16)
  { slug: "pearl-corner", name: "Pearl Corner", collection: "corner", size: "57 × 57", price: 269500, isJacuzzi: true, baseJets: 4, pillows: 2 },
  { slug: "super-crown-corner", name: "Super Crown Corner", collection: "corner", size: "59 × 59", price: 269500, isJacuzzi: true, baseJets: 4, pillows: 2 },
  { slug: "dream-corner", name: "Dream Corner", collection: "corner", size: "49 × 49", price: 234300, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "aqua-corner", name: "Aqua Corner", collection: "corner", size: "66 × 31 × 45", price: 269500, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "realto-corner", name: "Realto Corner", collection: "corner", size: "58 × 58", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "step-corner", name: "Step Corner", collection: "corner", size: "40 × 40", price: 223300, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "milano-corner", name: "Milano Corner", collection: "corner", size: "63 × 63", price: 242000, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "sigma-corner", name: "Sigma Corner", collection: "corner", size: "59 × 59", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "twin-corner", name: "Twin Corner", collection: "corner", size: "56 × 56", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 2 },
  { slug: "ferrari-corner", name: "Ferrari Corner", collection: "corner", size: 56 + " × " + 56, price: 234850, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "crown-corner", name: "Crown Corner", collection: "corner", size: "59 × 59", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "optra-corner", name: "Optra Corner", collection: "corner", size: "57 × 57", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 2 },
  { slug: "niagra-corner", name: "Niagra Corner", collection: "corner", size: "52 × 52", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "linton-classic-corner", name: "Linton Classic Corner", collection: "corner", size: "60 × 40", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "delta-corner", name: "Delta Corner", collection: "corner", size: "56 × 56", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "prestage-corner", name: "Prestage Corner", collection: "corner", size: "55 × 55", price: 234850, isJacuzzi: true, baseJets: 4, pillows: 2 },

  // 03 — Rectangular Jacuzzi (12)
  { slug: "sabrin", name: "Sabrin", collection: "rectangular", size: "66 × 36", price: 253000, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "fiesta", name: "Fiesta", collection: "rectangular", size: "66 × 32", price: 253000, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "elite", name: "Elite", collection: "rectangular", size: "72 × 42", price: 297000, isJacuzzi: true, baseJets: 4, pillows: 2 },
  { slug: "nova", name: "Nova", collection: "rectangular", size: "34 × 67", price: 272800, isJacuzzi: true, baseJets: 4, pillows: 2 },
  { slug: "aurora", name: "Aurora", collection: "rectangular", size: "46 × 71", price: 325600, isJacuzzi: true, baseJets: 4, pillows: 2 },
  { slug: "mini-seater", name: "Mini Seater", collection: "rectangular", size: "59 × 32", price: 228800, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "lira", name: "Lira", collection: "rectangular", size: "66 × 32", price: 228800, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "diamond", name: "Diamond", collection: "rectangular", size: "68 × 34", price: 231550, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "nexis", name: "Nexis", collection: "rectangular", size: "67 × 40", price: 231550, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "imperial", name: "Imperial", collection: "rectangular", size: "67 × 36", price: 231550, isJacuzzi: true, baseJets: 4, pillows: 1 },
  { slug: "izza", name: "Izza", collection: "rectangular", size: "66 × 29", price: 228800, isJacuzzi: true, baseJets: 4, pillows: 0 },
  { slug: "aria", name: "Aria", collection: "rectangular", size: "34 × 63", price: 248600, isJacuzzi: true, baseJets: 4, pillows: 1 },
];

const COLLECTION_DEFS = [
  {
    slug: "freestanding",
    path: "/collections/freestanding-bathtubs",
    index: "01",
    name: "Freestanding Bathtubs",
    image: "/images/editorial/collection-freestanding.webp",
    blurb:
      "Four freestanding moulds: three soaking-only bathtubs (Victoria, Pearl, Swan) and Luna, which includes a 4-jet Jacuzzi system.",
    dims: "63 × 29 to 36 × 71 in",
  },
  {
    slug: "corner",
    path: "/collections/corner-jacuzzi",
    index: "02",
    name: "Corner Jacuzzi",
    image: "/images/editorial/collection-corner.webp",
    blurb:
      "Sixteen corner Jacuzzi moulds from 40 × 40 to 63 × 63 inches, each built with four standard base jets and optional upgrades.",
    dims: "40 × 40 to 63 × 63 in",
  },
  {
    slug: "rectangular",
    path: "/collections/rectangular-jacuzzi",
    index: "03",
    name: "Rectangular Jacuzzi",
    image: "/images/editorial/collection-rectangular.webp",
    blurb:
      "Twelve rectangular Jacuzzi moulds from 59 × 32 to 72 × 42 inches, each equipped with four standard base jets and a 1 HP motor.",
    dims: "59 × 32 to 72 × 42 in",
  },
];

export const COLLECTIONS = COLLECTION_DEFS.map((c) => {
  const inCollection = MODELS.filter((m) => m.collection === c.slug);
  const from = Math.min(...inCollection.map((m) => m.price));
  return { ...c, from, moulds: inCollection.length };
});

export function getCollection(slug) {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function collectionPath(slug) {
  return getCollection(slug)?.path || "/designs";
}

const JACUZZI_BASE = [
  "4 standard base jets",
  "1 HP motor",
  "On/off switch",
  "Speed control",
  "Waterfall",
  "Hand shower",
  "Stainless steel frame",
  "Hot & cold mixer controls",
];

function parseNumericParts(size) {
  return size
    .split(/[×x]/)
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => !Number.isNaN(n));
}

function buildDesign(model) {
  const collection = COLLECTIONS.find((c) => c.slug === model.collection);
  const collectionName = collection.name;
  const dims = `${model.size} in`;
  const image = productImage(model.slug);
  const parts = parseNumericParts(model.size);
  // Only expose parsed axis values for 2-dimension strings; keep 3-dimension strings (e.g. Aqua Corner) raw.
  const parsedDimensions = parts.length === 2 ? { first: parts[0], second: parts[1] } : null;
  const maxDimension = parts.length ? Math.max(...parts) : 0;

  let features;
  let specs;
  let tagline;
  let description;

  if (!model.isJacuzzi) {
    features = [
      "Freestanding soaking bathtub",
      `${BUSINESS.sheetThickness} sanitary acrylic sheet`,
      "Stainless steel frame",
    ];
    specs = [
      { k: "Dimensions", v: dims },
      { k: "Type", v: "Soaking-only bathtub" },
      { k: "Jets", v: "None" },
      { k: "Pillows", v: "None" },
      { k: "Sheet", v: BUSINESS.sheetThickness },
      { k: "Frame", v: "Stainless steel" },
      { k: "Delivery", v: BUSINESS.deliveryDays },
      { k: "Warranty", v: BUSINESS.warranty },
    ];
    tagline = `Freestanding soaking bathtub · ${model.size} in.`;
    description = `${model.name} is a freestanding soaking-only bathtub measuring ${model.size} inches, cast from ${BUSINESS.sheetThickness} acrylic sheet on a stainless steel frame in Lahore. No jets or Jacuzzi motor.`;
  } else {
    features = [...JACUZZI_BASE];
    if (model.pillows > 0) {
      features.push(`${model.pillows} included pillow${model.pillows > 1 ? "s" : ""}`);
    }
    features.push("Glossy white base or glossy black customization");
    specs = [
      { k: "Dimensions", v: dims },
      { k: "Type", v: "Jacuzzi-equipped" },
      { k: "Base jets", v: `${model.baseJets} standard (max 6 total)` },
      { k: "Pillows", v: model.pillows > 0 ? `${model.pillows} included` : "None" },
      { k: "Motor", v: "1 HP" },
      { k: "Controls", v: "On/off switch, speed control, hot & cold mixer" },
      { k: "Fittings", v: "Waterfall & hand shower" },
      { k: "Sheet", v: BUSINESS.sheetThickness },
      { k: "Frame", v: "Stainless steel" },
      { k: "Delivery", v: BUSINESS.deliveryDays },
      { k: "Warranty", v: BUSINESS.warranty },
    ];
    const pillowWord = model.pillows > 1 ? "s" : "";
    const tagPill = model.pillows > 0 ? ` · ${model.pillows} pillow${pillowWord}` : "";
    tagline = `${model.baseJets}-jet Jacuzzi · ${model.size} in.${tagPill}`;
    const pillowSentence =
      model.pillows > 0
        ? ` Includes ${model.pillows} model-specific pillow${pillowWord}.`
        : "";
    description = `${model.name} is a ${collectionName.toLowerCase()} measuring ${model.size} inches with ${model.baseJets} standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, hot & cold mixer controls, and a stainless steel frame.${pillowSentence} Built from ${BUSINESS.sheetThickness} acrylic sheet in Lahore.`;
  }

  return {
    slug: model.slug,
    name: model.name,
    collection: model.collection,
    collectionName,
    functionalType: model.isJacuzzi ? "jacuzzi" : "soaking",
    isJacuzzi: model.isJacuzzi,
    image,
    price: model.price,
    size: model.size,
    dims,
    parsedDimensions,
    maxDimension,
    jets: model.baseJets,
    baseJets: model.baseJets,
    maxJets: model.isJacuzzi ? 6 : 0,
    maxExtraJets: model.isJacuzzi ? 2 : 0,
    pillows: model.pillows,
    eligibleAddons: model.isJacuzzi ? ["light", "airbubble", "extra_jet"] : [],
    eligibleFinishes: model.isJacuzzi ? ["white", "black"] : [],
    tagline,
    description,
    features,
    specs,
  };
}

export const DESIGNS = MODELS.map(buildDesign);

export const PILLARS = [
  {
    index: "01",
    title: "4 standard base jets (up to 6)",
    body: "Every Jacuzzi-equipped model includes four standard base jets, with the option to add one or two additional jets (maximum six total).",
  },
  {
    index: "02",
    title: "1 HP motor & speed control",
    body: "Equipped with a 1 HP motor, dedicated on/off switch, and speed control mounted at the factory.",
  },
  {
    index: "03",
    title: "Waterfall, hand shower & mixers",
    body: "Includes a waterfall spout, hand shower, and hot & cold mixer controls integrated into the unit.",
  },
  {
    index: "04",
    title: "3 mm sheet & stainless frame",
    body: `Built from ${BUSINESS.sheetThickness} acrylic sheet supported by a stainless steel frame in our Lahore workshop.`,
  },
];

export const STEPS = [
  {
    index: "01",
    title: "Configure",
    body: "Choose a mould and, for Jacuzzi models, select finish and optional accessories on the design page or in the studio.",
  },
  {
    index: "02",
    title: "Send on WhatsApp",
    body: "Send your single model or multi-product enquiry bag directly to our official WhatsApp (+92 339 4777477).",
  },
  {
    index: "03",
    title: "Confirm & advance",
    body: "Our team confirms your configuration, delivery charges for your city, and payment details on WhatsApp. A 50% advance initiates production.",
  },
  {
    index: "04",
    title: "Made in Lahore",
    body: "Your tub is manufactured to order in our Bedian Road factory in Lahore.",
  },
  {
    index: "05",
    title: "20 working days delivery",
    body: "20 working days total delivery time across Pakistan. Freight charges are separate and quoted by delivery address. Installation is not provided.",
  },
];

export const SPEC_SHEET = [
  { k: "Catalogue", v: "32 active moulds (4 / 16 / 12)" },
  { k: "Sheet thickness", v: BUSINESS.sheetThickness },
  { k: "Jacuzzi base", v: "4 jets, 1 HP motor, waterfall, hand shower" },
  { k: "Delivery time", v: `${BUSINESS.deliveryDays} nationwide` },
  { k: "Freight", v: "Separate, quoted by delivery address" },
  { k: "Installation", v: "Not provided" },
  { k: "Warranty", v: BUSINESS.warranty },
];

export function getDesign(slug) {
  return DESIGNS.find((d) => d.slug === slug);
}
