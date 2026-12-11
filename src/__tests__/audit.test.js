import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { BUSINESS, SITE_URL, WHATSAPP_DIGITS, WHATSAPP_NUMBER, waLink } from "@/lib/business";
import { COLLECTIONS, DESIGNS, getDesign } from "@/lib/designs";
import {
  ADDONS,
  EXTRA_JET_PRICE,
  GLOSSY_BLACK_MIN_SURCHARGE,
  GLOSSY_BLACK_NOTICE,
  MAX_EXTRA_JETS,
  MAX_TOTAL_JETS,
  addonsFor,
  calculateConfigPrice,
  clampExtraJets,
  finishesFor,
  sanitizeConfiguration,
} from "@/lib/pricing";
import { bagLineKey, resolveBagLines } from "@/lib/cart";
import {
  buildBagWhatsAppUrl,
  buildProductWhatsAppUrl,
  formatBagOrderText,
  formatProductOrderText,
} from "@/lib/whatsapp";
import { collectionPageLd, localBusinessLd, pageMeta, productLd, webSiteLd } from "@/lib/seo";
import { serializeJsonLd } from "@/components/site/JsonLd";
import { buildSitemapXml } from "@/routes/sitemap[.]xml";
import { resolveLeakedSitePath } from "@/routes/_site.$";

const EXPECTED_CATALOGUE = [
  // Freestanding (4)
  { slug: "victoria", name: "Victoria", collection: "freestanding", size: "63 × 29", price: 231000, isJacuzzi: false, baseJets: 0 },
  { slug: "pearl", name: "Pearl", collection: "freestanding", size: "29 × 68", price: 229900, isJacuzzi: false, baseJets: 0 },
  { slug: "swan", name: "Swan", collection: "freestanding", size: "30 × 67", price: 229900, isJacuzzi: false, baseJets: 0 },
  { slug: "luna", name: "Luna", collection: "freestanding", size: "36 × 71", price: 272800, isJacuzzi: true, baseJets: 4 },
  // Corner (16)
  { slug: "pearl-corner", name: "Pearl Corner", collection: "corner", size: "57 × 57", price: 269500, isJacuzzi: true, baseJets: 4 },
  { slug: "super-crown-corner", name: "Super Crown Corner", collection: "corner", size: "59 × 59", price: 269500, isJacuzzi: true, baseJets: 4 },
  { slug: "dream-corner", name: "Dream Corner", collection: "corner", size: "49 × 49", price: 234300, isJacuzzi: true, baseJets: 4 },
  { slug: "aqua-corner", name: "Aqua Corner", collection: "corner", size: "66 × 31 × 45", price: 269500, isJacuzzi: true, baseJets: 4 },
  { slug: "realto-corner", name: "Realto Corner", collection: "corner", size: "58 × 58", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "step-corner", name: "Step Corner", collection: "corner", size: "40 × 40", price: 223300, isJacuzzi: true, baseJets: 4 },
  { slug: "milano-corner", name: "Milano Corner", collection: "corner", size: "63 × 63", price: 242000, isJacuzzi: true, baseJets: 4 },
  { slug: "sigma-corner", name: "Sigma Corner", collection: "corner", size: "59 × 59", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "twin-corner", name: "Twin Corner", collection: "corner", size: "56 × 56", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "ferrari-corner", name: "Ferrari Corner", collection: "corner", size: "56 × 56", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "crown-corner", name: "Crown Corner", collection: "corner", size: "59 × 59", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "optra-corner", name: "Optra Corner", collection: "corner", size: "57 × 57", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "niagra-corner", name: "Niagra Corner", collection: "corner", size: "52 × 52", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "linton-classic-corner", name: "Linton Classic Corner", collection: "corner", size: "60 × 40", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "delta-corner", name: "Delta Corner", collection: "corner", size: "56 × 56", price: 234850, isJacuzzi: true, baseJets: 4 },
  { slug: "prestage-corner", name: "Prestage Corner", collection: "corner", size: "55 × 55", price: 234850, isJacuzzi: true, baseJets: 4 },
  // Rectangular (12)
  { slug: "sabrin", name: "Sabrin", collection: "rectangular", size: "66 × 36", price: 253000, isJacuzzi: true, baseJets: 4 },
  { slug: "fiesta", name: "Fiesta", collection: "rectangular", size: "66 × 32", price: 253000, isJacuzzi: true, baseJets: 4 },
  { slug: "elite", name: "Elite", collection: "rectangular", size: "72 × 42", price: 297000, isJacuzzi: true, baseJets: 4 },
  { slug: "nova", name: "Nova", collection: "rectangular", size: "34 × 67", price: 272800, isJacuzzi: true, baseJets: 4 },
  { slug: "aurora", name: "Aurora", collection: "rectangular", size: "46 × 71", price: 325600, isJacuzzi: true, baseJets: 4 },
  { slug: "mini-seater", name: "Mini Seater", collection: "rectangular", size: "59 × 32", price: 228800, isJacuzzi: true, baseJets: 4 },
  { slug: "lira", name: "Lira", collection: "rectangular", size: "66 × 32", price: 228800, isJacuzzi: true, baseJets: 4 },
  { slug: "diamond", name: "Diamond", collection: "rectangular", size: "68 × 34", price: 231550, isJacuzzi: true, baseJets: 4 },
  { slug: "nexis", name: "Nexis", collection: "rectangular", size: "67 × 40", price: 231550, isJacuzzi: true, baseJets: 4 },
  { slug: "imperial", name: "Imperial", collection: "rectangular", size: "67 × 36", price: 231550, isJacuzzi: true, baseJets: 4 },
  { slug: "izza", name: "Izza", collection: "rectangular", size: "66 × 29", price: 228800, isJacuzzi: true, baseJets: 4 },
  { slug: "aria", name: "Aria", collection: "rectangular", size: "34 × 63", price: 248600, isJacuzzi: true, baseJets: 4 },
];

describe("Canonical catalogue & pricing", () => {
  it("contains exactly 32 active models with 4 / 16 / 12 collection counts and no Italian", () => {
    expect(DESIGNS).toHaveLength(32);
    expect(COLLECTIONS.map((c) => [c.slug, c.moulds])).toEqual([
      ["freestanding", 4],
      ["corner", 16],
      ["rectangular", 12],
    ]);
    expect(DESIGNS.some((d) => d.slug.includes("italian") || d.name.toLowerCase().includes("italian"))).toBe(false);
    expect(COLLECTIONS.some((c) => c.slug.includes("italian") || c.name.toLowerCase().includes("italian"))).toBe(false);
  });

  it("matches every model's exact name, collection, dimensions, price, and capability", () => {
    for (const expected of EXPECTED_CATALOGUE) {
      const actual = getDesign(expected.slug);
      expect(actual, `Missing ${expected.slug}`).toBeDefined();
      expect(actual.name).toBe(expected.name);
      expect(actual.collection).toBe(expected.collection);
      expect(actual.size).toBe(expected.size);
      expect(actual.price).toBe(expected.price);
      expect(actual.isJacuzzi).toBe(expected.isJacuzzi);
      expect(actual.baseJets).toBe(expected.baseJets);
      expect(actual).not.toHaveProperty("compare");
      expect(actual).not.toHaveProperty("original");
    }
  });

  it("preserves Aqua Corner's 3-axis dimension string without inventing length/width", () => {
    const aqua = getDesign("aqua-corner");
    expect(aqua.size).toBe("66 × 31 × 45");
    expect(aqua.dims).toBe("66 × 31 × 45 in");
    expect(aqua.parsedDimensions).toBeNull();
  });

  it("treats Luna as Jacuzzi-capable with 4 base jets and restricts Victoria, Pearl, Swan as soaking-only", () => {
    const luna = getDesign("luna");
    expect(luna.collection).toBe("freestanding");
    expect(luna.isJacuzzi).toBe(true);
    expect(luna.baseJets).toBe(4);
    expect(addonsFor(luna).length).toBeGreaterThan(0);
    expect(finishesFor(luna).length).toBe(2);

    for (const slug of ["victoria", "pearl", "swan"]) {
      const tub = getDesign(slug);
      expect(tub.isJacuzzi).toBe(false);
      expect(tub.baseJets).toBe(0);
      expect(addonsFor(tub)).toEqual([]);
      expect(finishesFor(tub)).toEqual([]);
      expect(clampExtraJets(tub, 2)).toBe(0);
    }
  });

  it("enforces max 2 additional jets (max 6 total), correct accessory prices, and no pillow add-on", () => {
    expect(MAX_EXTRA_JETS).toBe(2);
    expect(MAX_TOTAL_JETS).toBe(6);
    expect(EXTRA_JET_PRICE).toBe(6000);
    expect(ADDONS.find((a) => a.id === "light")?.price).toBe(7000);
    expect(ADDONS.find((a) => a.id === "airbubble")?.price).toBe(50000);
    expect(ADDONS.some((a) => a.id.includes("pillow") || a.name.toLowerCase().includes("pillow"))).toBe(false);

    const sabrin = getDesign("sabrin");
    expect(clampExtraJets(sabrin, 5)).toBe(2);
    expect(clampExtraJets(sabrin, -1)).toBe(0);

    const calc = calculateConfigPrice(sabrin, {
      finish: "black",
      addons: ["light", "airbubble"],
      extraJets: 2,
    });
    expect(calc.basePrice).toBe(253000);
    expect(calc.extraJetsCount).toBe(2);
    expect(calc.extraJetsTotal).toBe(12000);
    expect(calc.addonsTotal).toBe(57000);
    expect(calc.confirmedUnitTotal).toBe(253000 + 12000 + 57000);
    expect(calc.finishMinSurcharge).toBe(GLOSSY_BLACK_MIN_SURCHARGE);
    expect(calc.minEstimatedUnitTotal).toBe(253000 + 12000 + 57000 + 20000);
    expect(calc.hasUnconfirmedFinish).toBe(true);
  });

  it("strips invalid Jacuzzi options from soaking-only models", () => {
    const victoria = getDesign("victoria");
    const clean = sanitizeConfiguration(victoria, {
      finish: "black",
      addons: ["light", "airbubble"],
      extraJets: 2,
    });
    expect(clean).toEqual({ finish: null, addons: [], extraJets: 0 });
  });
});

describe("WhatsApp & enquiry bag", () => {
  it("uses official WhatsApp number +92 339 4777477 everywhere", () => {
    expect(WHATSAPP_NUMBER).toBe("+92 339 4777477");
    expect(WHATSAPP_DIGITS).toBe("923394777477");
    expect(waLink("test")).toMatch(/^https:\/\/wa\.me\/923394777477\?text=/);
  });

  it("keeps multiple configurations of the same model distinct and ignores stale stored prices", () => {
    const k1 = bagLineKey("sabrin", { finish: "white", addons: ["light"], extraJets: 0 });
    const k2 = bagLineKey("sabrin", { finish: "white", addons: ["light"], extraJets: 2 });
    const k3 = bagLineKey("sabrin", { finish: "black", addons: ["light"], extraJets: 0 });
    expect(k1).not.toBe(k2);
    expect(k1).not.toBe(k3);

    const resolved = resolveBagLines([
      { slug: "sabrin", finish: "white", addons: ["light"], extraJets: 0, qty: 1, price: 999 },
      { slug: "sabrin", finish: "black", addons: [], extraJets: 2, qty: 2, price: 1 },
    ]);
    expect(resolved).toHaveLength(2);
    expect(resolved[0].lineConfirmedTotal).toBe(253000 + 7000);
    expect(resolved[1].lineConfirmedTotal).toBe((253000 + 12000) * 2);
    expect(resolved[1].calc.hasUnconfirmedFinish).toBe(true);
  });

  it("formats single-product and multi-product WhatsApp messages with unconfirmed finish notes", () => {
    const elite = getDesign("elite");
    const text = formatProductOrderText(elite, { finish: "black", addons: ["light"], extraJets: 1 }, 2);
    expect(text).toContain("Elite");
    expect(text).toContain("72 × 42 in");
    expect(text).toContain(GLOSSY_BLACK_NOTICE);
    expect(text).toContain("4 base + 1 additional = 5 total");
    expect(text).toContain("Jacuzzi light");
    expect(text).toContain("20 working days total delivery time");
    expect(text).toContain("Minimum starting estimate");
    expect(buildProductWhatsAppUrl(elite, {}, 1)).toContain("https://wa.me/923394777477?text=");

    const bagLines = resolveBagLines([
      { slug: "victoria", qty: 1 },
      { slug: "luna", finish: "black", addons: ["airbubble"], extraJets: 2, qty: 1 },
    ]);
    const bagText = formatBagOrderText(bagLines);
    expect(bagText).toContain("Victoria");
    expect(bagText).toContain("Luna");
    expect(bagText).toContain(GLOSSY_BLACK_NOTICE);
    expect(bagText).toContain("Minimum starting estimate");
    expect(buildBagWhatsAppUrl(bagLines)).toContain("https://wa.me/923394777477?text=");
  });
});

describe("SEO, structured data & content hygiene", () => {
  it("uses www.royalbathtub.com canonical URLs and valid sitemap with 32 products", () => {
    expect(SITE_URL).toBe("https://www.royalbathtub.com");
    const xml = buildSitemapXml();
    expect(xml).not.toContain(".pk");
    expect(xml).not.toContain("/bag");
    expect(xml).not.toContain("/track");
    expect(xml).not.toContain("/_site/");
    expect(xml).not.toContain("/shop");
    expect(xml).not.toContain("italian");
    expect(xml).not.toContain("<lastmod>");
    expect(xml).not.toContain("<changefreq>");
    expect(xml).not.toContain("<priority>");
    expect(xml).toContain("https://www.royalbathtub.com/studio</loc>");
    expect(xml).toContain("https://www.royalbathtub.com/cancellation-and-returns</loc>");
    expect(xml).not.toContain("?collection=");
    for (const c of COLLECTIONS) {
      expect(xml).toContain(`https://www.royalbathtub.com${c.path}</loc>`);
    }
    for (const d of DESIGNS) {
      expect(xml).toContain(`https://www.royalbathtub.com/designs/${d.slug}</loc>`);
    }
  });

  it("matches Product JSON-LD price to canonical model price and escapes script tags", () => {
    const aurora = getDesign("aurora");
    const ld = productLd(aurora);
    expect(ld.offers.price).toBe(325600);
    expect(ld.offers.priceCurrency).toBe("PKR");
    expect(ld.offers).not.toHaveProperty("availability");
    expect(ld.offers).not.toHaveProperty("shippingDetails");
    expect(ld.offers).not.toHaveProperty("hasMerchantReturnPolicy");
    expect(ld).not.toHaveProperty("review");
    expect(ld).not.toHaveProperty("aggregateRating");

    const orgLd = localBusinessLd();
    expect(orgLd.telephone).toBe("+92 339 4777477");
    expect(orgLd).not.toHaveProperty("priceRange");
    expect(orgLd.hasMerchantReturnPolicy).toEqual({
      "@type": "MerchantReturnPolicy",
      merchantReturnLink: "https://www.royalbathtub.com/cancellation-and-returns",
    });

    const siteLd = webSiteLd();
    expect(siteLd["@type"]).toBe("WebSite");
    expect(siteLd.name).toBe("Royal Bath Tub");
    expect(siteLd.alternateName).toBe("RBT");
    expect(siteLd.url).toBe("https://www.royalbathtub.com/");
    expect(siteLd.publisher["@id"]).toBe("https://www.royalbathtub.com/#organization");

    expect(serializeJsonLd({ test: "</script>" })).not.toContain("</script>");

    expect(resolveLeakedSitePath("collections/rectangular-jacuzzi")).toBe("/collections/rectangular-jacuzzi");
    expect(resolveLeakedSitePath("guides/jacuzzi-installation-pakistan")).toBe("/guides/jacuzzi-installation-pakistan");
    expect(resolveLeakedSitePath("studio")).toBe("/studio");
    expect(resolveLeakedSitePath("designs/")).toBe("/designs");
    expect(resolveLeakedSitePath("designs/sabrin")).toBe("/designs/sabrin");
    expect(resolveLeakedSitePath("non-existent-page")).toBeNull();
    expect(BUSINESS).not.toHaveProperty("woodenCrateFee");
    expect(BUSINESS.deliveryPolicy).not.toMatch(/6,000|wooden-crate/i);

    const bagMeta = pageMeta({ title: "Bag", description: "Bag", path: "/bag", noindex: true });
    expect(bagMeta.meta.some((m) => m.name === "robots" && m.content === "noindex, nofollow")).toBe(true);

    const cornerCol = COLLECTIONS.find((c) => c.slug === "corner");
    const cornerItems = DESIGNS.filter((d) => d.collection === "corner");
    const colLd = collectionPageLd({
      name: cornerCol.name,
      description: cornerCol.blurb,
      path: cornerCol.path,
      image: cornerCol.image,
      items: cornerItems,
    });
    expect(colLd["@type"]).toBe("CollectionPage");
    expect(colLd.mainEntity["@type"]).toBe("ItemList");
    expect(colLd.mainEntity.numberOfItems).toBe(16);
    expect(colLd.publisher["@id"]).toBe("https://www.royalbathtub.com/#organization");
  });

  it("contains no forbidden phone numbers, 50% discount, 6 mm, 10-15 days, or installation promises in src/public", () => {
    const root = path.resolve(process.cwd());
    const files = [];
    function walk(dir) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === "__tests__" || entry.name === "node_modules") continue;
          walk(full);
        } else if (/\.(js|jsx|txt|json)$/.test(entry.name)) {
          files.push(full);
        }
      }
    }
    walk(path.join(root, "src"));
    walk(path.join(root, "public"));

    const forbidden = [
      /322\s*6005244/,
      /300\s*848\s*8811/,
      /royalbathtub\.pk/i,
      /6\s*mm/i,
      /10\s*[–-]\s*15\s+working\s+days/i,
      /ten\s+to\s+fifteen\s+working\s+days/i,
      /installation\s+in\s+lahore/i,
      /half\s+the\s+showroom/i,
      /VITE_CRM_API_KEY/,
      /bank\s+alfalah/i,
      /\b20\s+days\b/i,
      /\b20-day\b/i,
      /\?collection=/i,
    ];

    for (const file of files) {
      if (file.endsWith("routeTree.gen.ts")) continue;
      const content = fs.readFileSync(file, "utf8");
      for (const pattern of forbidden) {
        expect(content, `${pattern} found in ${file}`).not.toMatch(pattern);
      }
    }

    expect(COLLECTIONS.map((c) => c.path)).toEqual([
      "/collections/freestanding-bathtubs",
      "/collections/corner-jacuzzi",
      "/collections/rectangular-jacuzzi",
    ]);

    expect(BUSINESS.deliveryDays).toBe("20 working days");
    const indexCss = fs.readFileSync(path.join(root, "src", "index.css"), "utf8");
    expect(indexCss).toContain(".btn-outline");

    const robots = fs.readFileSync(path.join(root, "public", "robots.txt"), "utf8");
    expect(robots).not.toMatch(/Disallow:\s*\/bag/i);
  });
});

import {
  GA_CURRENCY,
  GA_MEASUREMENT_ID,
  toGaItem,
  trackAddToEnquiryBag,
  trackProductConfigurationChange,
  trackRemoveFromEnquiryBag,
  trackSelectItem,
  trackViewEnquiryBag,
  trackViewItem,
  trackViewItemList,
  trackWhatsAppClick,
} from "@/lib/analytics";

describe("Google Analytics 4 (GA4)", () => {
  it("uses G-S8ZGD8HDHR and PKR currency and emits structured non-PII events", () => {
    expect(GA_MEASUREMENT_ID).toBe("G-S8ZGD8HDHR");
    expect(GA_CURRENCY).toBe("PKR");

    const calls = [];
    globalThis.window = { gtag: (...args) => calls.push(args) };

    try {
      const sabrin = getDesign("sabrin");
      expect(toGaItem(sabrin)).toEqual({
        item_id: "sabrin",
        item_name: "Sabrin",
        item_category: "Rectangular Jacuzzi",
        price: 253000,
        quantity: 1,
      });

      trackViewItem(sabrin);
      trackViewItemList({ listId: "rectangular", listName: "Rectangular Jacuzzi", designs: [sabrin] });
      trackSelectItem(sabrin, { listId: "rectangular", listName: "Rectangular Jacuzzi", index: 0 });
      trackProductConfigurationChange({
        design: sabrin,
        optionName: "finish",
        optionValue: "Glossy Black",
        priceDelta: 20000,
      });
      trackAddToEnquiryBag({
        design: sabrin,
        calc: { confirmedUnitTotal: 259000, finish: { label: "Glossy Black" } },
        qty: 1,
      });
      trackViewEnquiryBag({
        items: [{ design: sabrin, calc: { confirmedUnitTotal: 259000, finish: { label: "Glossy Black" } }, qty: 1 }],
        confirmedSubtotal: 259000,
      });
      trackRemoveFromEnquiryBag({
        design: sabrin,
        calc: { confirmedUnitTotal: 259000, finish: { label: "Glossy Black" } },
        qty: 1,
      });
      trackWhatsAppClick({
        buttonLocation: "product_detail_primary",
        pageType: "product_detail",
        itemCount: 1,
        enquiryContext: "sabrin",
      });

      const eventNames = calls.map((c) => c[1]);
      expect(eventNames).toEqual([
        "view_item",
        "view_item_list",
        "select_item",
        "product_configuration_change",
        "add_to_enquiry_bag",
        "view_enquiry_bag",
        "remove_from_enquiry_bag",
        "whatsapp_click",
      ]);

      const serialized = JSON.stringify(calls);
      expect(serialized).not.toContain("wa.me");
      expect(serialized).not.toContain("923394777477");
    } finally {
      delete globalThis.window;
    }
  });
});
