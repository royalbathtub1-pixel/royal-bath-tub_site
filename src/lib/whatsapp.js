import { waLink } from "@/lib/business";
import { pkr } from "@/lib/format";
import { addonById, calculateConfigPrice } from "@/lib/pricing";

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
      `• Finish: ${calc.finish.label}${
        calc.hasUnconfirmedFinish ? " (surcharge to be confirmed on WhatsApp)" : " (included in base)"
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
    lines.push(`• Confirmed subtotal (before Glossy Black finish quote): ${pkr(confirmedTotal)}`);
    lines.push(`• Note: Please confirm the Glossy Black finish price.`);
  } else {
    lines.push(`• Confirmed total: ${pkr(confirmedTotal)}`);
  }

  lines.push(`• Delivery: 20 days nationwide. Please share delivery charges for my city/address.`);
  return lines.join("\n");
}

export function buildProductWhatsAppUrl(design, config = {}, qty = 1) {
  return waLink(formatProductOrderText(design, config, qty));
}

export function formatBagOrderText(resolvedLines = []) {
  if (!resolvedLines.length) return "";
  let confirmedSubtotal = 0;
  let anyUnconfirmedFinish = false;

  const itemBlocks = resolvedLines.map((line, idx) => {
    const { design, config, qty } = line;
    const calc = calculateConfigPrice(design, config);
    const lineTotal = calc.confirmedUnitTotal * qty;
    confirmedSubtotal += lineTotal;
    if (calc.hasUnconfirmedFinish) anyUnconfirmedFinish = true;

    const parts = [
      `${idx + 1}. ${design.name} (${design.dims}) × ${qty}`,
      `   Base: ${pkr(calc.basePrice)}`,
    ];

    if (design.isJacuzzi) {
      parts.push(
        `   Finish: ${calc.finish.label}${
          calc.hasUnconfirmedFinish ? " (price confirmation required)" : " (base)"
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

    parts.push(
      `   Line confirmed total: ${pkr(lineTotal)}${
        calc.hasUnconfirmedFinish ? " + finish quote" : ""
      }`
    );
    return parts.join("\n");
  });

  const footer = [
    anyUnconfirmedFinish
      ? `Confirmed subtotal (excluding unconfirmed finish quote): ${pkr(confirmedSubtotal)}`
      : `Confirmed subtotal: ${pkr(confirmedSubtotal)}`,
    `Delivery: 20 days nationwide. Delivery charges are separate — please quote for my city/address.`,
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
