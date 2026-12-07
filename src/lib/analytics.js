// Centralized Google Analytics 4 (GA4) helper for Royal Bath Tub.
// Measurement ID: G-S8ZGD8HDHR (Stream ID: 16496427400)
// SPA page_view tracking is handled by GA4 Enhanced Measurement (browser history changes)
// via the single global gtag('config', GA_MEASUREMENT_ID) in __root.jsx.
// Never transmit PII (names, phones, emails, addresses, or WhatsApp message text).

export const GA_MEASUREMENT_ID = "G-S8ZGD8HDHR";
export const GA_CURRENCY = "PKR";

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const clean = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) clean[k] = v;
  }
  window.gtag("event", eventName, clean);
}

export function toGaItem(design, { quantity = 1, variant, index } = {}) {
  if (!design) return null;
  const item = {
    item_id: design.slug,
    item_name: design.name,
    item_category: design.collectionName,
    price: design.price,
    quantity,
  };
  if (variant) item.item_variant = variant;
  if (typeof index === "number") item.index = index;
  return item;
}

export function trackViewItem(design) {
  const item = toGaItem(design);
  if (!item) return;
  trackEvent("view_item", {
    currency: GA_CURRENCY,
    value: design.price,
    items: [item],
  });
}

export function trackViewItemList({ listId, listName, designs = [] }) {
  trackEvent("view_item_list", {
    item_list_id: listId,
    item_list_name: listName,
    items: designs.map((d, i) => toGaItem(d, { index: i })).filter(Boolean),
  });
}

export function trackSelectItem(design, { listId, listName, index } = {}) {
  const item = toGaItem(design, { index });
  if (!item) return;
  trackEvent("select_item", {
    item_list_id: listId,
    item_list_name: listName,
    items: [item],
  });
}

export function trackProductConfigurationChange({
  design,
  optionName,
  optionValue,
  priceDelta = 0,
}) {
  if (!design) return;
  trackEvent("product_configuration_change", {
    product_id: design.slug,
    product_name: design.name,
    option_name: optionName,
    option_value: String(optionValue),
    price_delta: priceDelta,
  });
}

export function trackAddToEnquiryBag({ design, calc, qty = 1 }) {
  const item = toGaItem(design, {
    quantity: qty,
    variant: calc?.finish?.label,
  });
  if (!item) return;
  const unitVal = calc?.confirmedUnitTotal ?? design.price;
  trackEvent("add_to_enquiry_bag", {
    currency: GA_CURRENCY,
    value: unitVal * qty,
    items: [{ ...item, price: unitVal }],
  });
}

export function trackRemoveFromEnquiryBag({ design, calc, qty = 1 }) {
  const item = toGaItem(design, {
    quantity: qty,
    variant: calc?.finish?.label,
  });
  if (!item) return;
  const unitVal = calc?.confirmedUnitTotal ?? design.price;
  trackEvent("remove_from_enquiry_bag", {
    currency: GA_CURRENCY,
    value: unitVal * qty,
    items: [{ ...item, price: unitVal }],
  });
}

export function trackViewEnquiryBag({ items = [], confirmedSubtotal = 0 }) {
  const gaItems = items
    .map((line) => {
      const item = toGaItem(line.design, {
        quantity: line.qty,
        variant: line.calc?.finish?.label,
      });
      if (!item) return null;
      return { ...item, price: line.calc?.confirmedUnitTotal ?? line.design.price };
    })
    .filter(Boolean);

  trackEvent("view_enquiry_bag", {
    currency: GA_CURRENCY,
    value: confirmedSubtotal,
    item_count: items.reduce((n, i) => n + i.qty, 0),
    items: gaItems,
  });
}

export function trackWhatsAppClick({
  buttonLocation,
  pageType,
  itemCount,
  enquiryContext,
}) {
  trackEvent("whatsapp_click", {
    button_location: buttonLocation,
    page_type: pageType,
    item_count: itemCount,
    enquiry_context: enquiryContext,
  });
}
