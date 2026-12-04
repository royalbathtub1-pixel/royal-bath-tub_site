import { BUSINESS, waLink } from "@/lib/business";
import { pkr } from "@/lib/format";
import { addonById, calculateConfigPrice, GLOSSY_BLACK_NOTICE } from "@/lib/pricing";

export function formatProductOrderText(design, config = {}, qty = 1) {
  const quantity = Math.max(1, Math.floor(Number(qty) || 1));
  const calc = calculateConfigPrice(design, config);
  const lines = [
    `Hello Royal Bath Tub, I would like to order:`,
    `• Model: ${design.name} (${design.collectionName})`,
    `• Dimensions: ${design.dims}`,
    `• Base price: ${pkr(calc.basePrice)}`,
    `• Quantity: ${quantity}`,
  ];

  if (design.isJacuzzi) {
    lines.push(
      `• Finish: ${
        calc.hasUnconfirmedFinish ? GLOSSY_BLACK_NOTICE : `${calc.finish.label} (included in base)`
      }`
    );
    const totalJets = design.baseJets + calc.extraJetsCount;
    lines.push(
      `• Jets: ${design.baseJets} base + ${calc.extraJetsCount} additional = ${totalJets} total${
        calc.extraJetsTotal > 0 ? ` (+${pkr(calc.extraJetsTotal)})` : ""
      }`
    );

    const selectedAddons = calc.addons.map((id) => addonById(id)).filter(Boolean);
    if (selectedAddons.length > 0) {
      lines.push(
        `• Accessories: ${selectedAddons
          .map((a) => `${a.name} (+${pkr(a.price)})`)
          .join(", ")}`
      );
    } else {
      lines.push(`• Accessories: None`);
    }
  } else {
    lines.push(`• Type: Soaking-only bathtub (no jets or Jacuzzi accessories)`);
  }

  const confirmedTotal = calc.confirmedUnitTotal * quantity;
  if (calc.hasUnconfirmedFinish) {
    const minEstimate = calc.minEstimatedUnitTotal * quantity;
    lines.push(`• Base & accessories subtotal: ${pkr(confirmedTotal)}`);
    lines.push(
      `• Minimum starting estimate (incl. PKR 20,000+ Glossy Black): ${pkr(minEstimate)}+ (final quote confirmed on WhatsApp)`
    );
  } else {
    lines.push(`• Confirmed total: ${pkr(confirmedTotal)}`);
  }

  lines.push(
    `• Delivery: ${BUSINESS.deliveryDays} total delivery time across Pakistan. Delivery charges are separate — please quote for my city/address.`
  );
  return lines.join("\n");
}

export function buildProductWhatsAppUrl(design, config = {}, qty = 1) {
  return waLink(formatProductOrderText(design, config, qty));
}

export function formatBagOrderText(resolvedLines = []) {
  if (!resolvedLines.length) return "";
  let confirmedSubtotal = 0;
  let minEstimatedSubtotal = 0;
  let anyUnconfirmedFinish = false;

  const itemBlocks = resolvedLines.map((line, idx) => {
    const { design, config, qty } = line;
    const calc = calculateConfigPrice(design, config);
    const lineConfirmed = calc.confirmedUnitTotal * qty;
    const lineMinEstimate = calc.minEstimatedUnitTotal * qty;
    confirmedSubtotal += lineConfirmed;
    minEstimatedSubtotal += lineMinEstimate;
    if (calc.hasUnconfirmedFinish) anyUnconfirmedFinish = true;

    const parts = [
      `${idx + 1}. ${design.name} (${design.dims}) × ${qty}`,
      `   Base: ${pkr(calc.basePrice)}`,
    ];

    if (design.isJacuzzi) {
      parts.push(
        `   Finish: ${
          calc.hasUnconfirmedFinish ? GLOSSY_BLACK_NOTICE : `${calc.finish.label} (base)`
        }`
      );
      const totalJets = design.baseJets + calc.extraJetsCount;
      parts.push(
        `   Jets: ${design.baseJets} base + ${calc.extraJetsCount} additional (${totalJets} total)${
          calc.extraJetsTotal > 0 ? ` (+${pkr(calc.extraJetsTotal)})` : ""
        }`
      );
      const selectedAddons = calc.addons.map((id) => addonById(id)).filter(Boolean);
      if (selectedAddons.length > 0) {
        parts.push(
          `   Accessories: ${selectedAddons
            .map((a) => `${a.name} (+${pkr(a.price)})`)
            .join(", ")}`
        );
      }
    } else {
      parts.push(`   Type: Soaking-only bathtub`);
    }

    if (calc.hasUnconfirmedFinish) {
      parts.push(
        `   Line base & accessories: ${pkr(lineConfirmed)} | Minimum starting estimate: ${pkr(lineMinEstimate)}+`
      );
    } else {
      parts.push(`   Line confirmed total: ${pkr(lineConfirmed)}`);
    }
    return parts.join("\n");
  });

  const footer = anyUnconfirmedFinish
    ? [
        `Base & accessories subtotal: ${pkr(confirmedSubtotal)}`,
        `Minimum starting estimate (incl. PKR 20,000+ Glossy Black): ${pkr(minEstimatedSubtotal)}+ (final quote confirmed on WhatsApp)`,
        `Delivery: ${BUSINESS.deliveryDays} total delivery time across Pakistan. Delivery charges are separate — please quote for my city/address.`,
      ]
    : [
        `Confirmed subtotal: ${pkr(confirmedSubtotal)}`,
        `Delivery: ${BUSINESS.deliveryDays} total delivery time across Pakistan. Delivery charges are separate — please quote for my city/address.`,
      ];

  return [
    "Hello Royal Bath Tub, I would like to place an enquiry for the following models:",
    "",
    ...itemBlocks,
    "",
    ...footer,
  ].join("\n");
}

export function buildBagWhatsAppUrl(resolvedLines = []) {
  return waLink(formatBagOrderText(resolvedLines));
}
