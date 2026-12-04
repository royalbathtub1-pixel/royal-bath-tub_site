// Centralized pricing, capability, and configuration rules for Royal Bath Tub.
// Single authoritative customer price per model (no discounts or compare-at pricing).

export const ADVANCE_RATE = 0.5;
export const BASE_JETS_JACUZZI = 4;
export const MAX_EXTRA_JETS = 2;
export const MAX_TOTAL_JETS = BASE_JETS_JACUZZI + MAX_EXTRA_JETS;
export const EXTRA_JET_PRICE = 6000;
export const GLOSSY_BLACK_MIN_SURCHARGE = 20000;
export const GLOSSY_BLACK_NOTICE =
  "Glossy Black finish — additional PKR 20,000+; final surcharge confirmed on WhatsApp.";

export const ADDONS = [
  { id: "light", name: "Jacuzzi light", price: 7000, jacuzziOnly: true },
  { id: "airbubble", name: "Air-bubble system", price: 50000, jacuzziOnly: true },
];

export const FINISHES = [
  {
    id: "white",
    label: "Glossy White",
    requiresQuote: false,
    minSurcharge: 0,
    note: "Included in base",
    dot: "bg-white",
  },
  {
    id: "black",
    label: "Glossy Black",
    requiresQuote: true,
    minSurcharge: GLOSSY_BLACK_MIN_SURCHARGE,
    note: GLOSSY_BLACK_NOTICE,
    dot: "bg-foreground",
  },
];

export function addonById(id) {
  return ADDONS.find((a) => a.id === id);
}

export function finishById(idOrLabel) {
  if (!idOrLabel) return FINISHES[0];
  return (
    FINISHES.find((f) => f.id === idOrLabel || f.label === idOrLabel) || FINISHES[0]
  );
}

// Add-ons only apply to Jacuzzi-capable models. Soaking-only tubs have no add-ons.
export function addonsFor(design) {
  if (design && design.isJacuzzi) return ADDONS;
  return [];
}

// Finish customization options apply to Jacuzzi-capable models only.
export function finishesFor(design) {
  if (design && design.isJacuzzi) return FINISHES;
  return [];
}

export function clampExtraJets(design, count) {
  if (!design || !design.isJacuzzi) return 0;
  const parsed = Math.floor(Number(count) || 0);
  return Math.max(0, Math.min(MAX_EXTRA_JETS, parsed));
}

export function sanitizeConfiguration(design, config = {}) {
  if (!design || !design.isJacuzzi) {
    return {
      finish: null,
      addons: [],
      extraJets: 0,
    };
  }

  const allowedIds = new Set(ADDONS.map((a) => a.id));
  const cleanAddons = Array.from(
    new Set((config.addons || []).filter((id) => allowedIds.has(id)))
  ).sort();
  const cleanFinish = finishById(config.finish).id;
  const cleanExtraJets = clampExtraJets(design, config.extraJets);

  return {
    finish: cleanFinish,
    addons: cleanAddons,
    extraJets: cleanExtraJets,
  };
}

export function addonsTotal(addonIds = []) {
  return addonIds.reduce((sum, id) => sum + (addonById(id)?.price || 0), 0);
}

export function extraJetsTotal(design, extraJets = 0) {
  return clampExtraJets(design, extraJets) * EXTRA_JET_PRICE;
}

export function calculateConfigPrice(design, config = {}) {
  const basePrice = design ? design.price : 0;
  const clean = sanitizeConfiguration(design, config);
  const addonsValue = addonsTotal(clean.addons);
  const jetsValue = extraJetsTotal(design, clean.extraJets);
  const finishObj = clean.finish ? finishById(clean.finish) : null;
  const hasUnconfirmedFinish = Boolean(finishObj?.requiresQuote);
  const finishMinSurcharge = finishObj?.minSurcharge || 0;
  const confirmedUnitTotal = basePrice + addonsValue + jetsValue;

  return {
    basePrice,
    addonsTotal: addonsValue,
    extraJetsCount: clean.extraJets,
    extraJetsTotal: jetsValue,
    confirmedUnitTotal,
    finishMinSurcharge,
    minEstimatedUnitTotal: confirmedUnitTotal + finishMinSurcharge,
    hasUnconfirmedFinish,
    finish: finishObj,
    addons: clean.addons,
  };
}

export const advanceOf = (total) => Math.round(total * ADVANCE_RATE);
export const balanceOf = (total) => total - advanceOf(total);
