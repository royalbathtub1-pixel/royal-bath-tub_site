import { createFileRoute, Link } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { COLLECTIONS, DESIGNS } from "@/lib/designs";
import { ADDONS, EXTRA_JET_PRICE } from "@/lib/pricing";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pkr } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/jacuzzi-prices-pakistan")({
  head: () =>
    pageMeta({
      title: "Prices & Ordering | Royal Bath Tub",
      description:
        "Complete factory-direct price list for all 32 Royal Bath Tub bathtubs and Jacuzzis in Pakistan, plus optional accessory prices and WhatsApp ordering details.",
      path: "/guides/jacuzzi-prices-pakistan",
    }),
  component: PricesGuidePage,
});

function PricesGuidePage() {
  const minPrice = Math.min(...DESIGNS.map((d) => d.price));
  const maxPrice = Math.max(...DESIGNS.map((d) => d.price));

  return (
    <GuideArticle
      slug="jacuzzi-prices-pakistan"
      eyebrow="Prices"
      title="Jacuzzi prices in Pakistan."
      intro={`Royal Bath Tub manufactures 32 active moulds in Lahore, priced from ${pkr(minPrice)} to ${pkr(maxPrice)}. Below is the complete current price list and accessory schedule.`}
      sections={[
        {
          h: "Factory-direct pricing",
          p: [
            "Royal Bath Tub sells directly from our Bedian Road, Lahore factory without a separate retail showroom or dealer layer. Each model has one current customer price listed across our product pages and enquiry bag.",
            `Every unit is built from ${BUSINESS.sheetThickness} sanitary acrylic sheet on a stainless steel frame and includes a ${BUSINESS.warranty}.`,
          ],
        },
        {
          h: "Optional accessories & finishes (Jacuzzi models)",
          p: [
            `Jacuzzi-capable models include 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, and hot & cold mixer controls. Optional upgrades are: ${ADDONS.map((a) => `${a.name} (${pkr(a.price)})`).join(", ")}, and up to 2 additional jets at ${pkr(EXTRA_JET_PRICE)} each (maximum 6 total jets).`,
            "Glossy White is included in the base variant for Jacuzzi models. Glossy Black finish — additional PKR 20,000+; final surcharge confirmed on WhatsApp. The three soaking-only freestanding tubs (Victoria, Pearl, Swan) do not support Jacuzzi accessories or finish customization.",
          ],
        },
        {
          h: "Ordering, delivery & freight",
          p: [
            `Orders are placed directly on WhatsApp (${WHATSAPP_NUMBER}). Total delivery time is ${BUSINESS.deliveryDays} nationwide across Pakistan. Delivery charges are separate from the product price and depend on your delivery address.`,
            "Installation is not provided by Royal Bath Tub. Payment terms (50% advance / 50% balance) are confirmed with our team on WhatsApp.",
          ],
        },
      ]}
      related={[
        { label: "Delivery & ordering guide", to: "/guides/delivery-and-ordering-guide" },
        { label: "Corner Jacuzzi guide", to: "/guides/corner-jacuzzi-buying-guide" },
        { label: "Accessories guide", to: "/guides/jacuzzi-accessories-add-ons-guide" },
        { label: "Browse designs", to: "/designs" },
        { label: "Contact on WhatsApp", to: "/contact" },
      ]}
    >
      <div className="mt-14 space-y-10 border-t border-border pt-10">
        <div>
          <h2 className="text-[22px] tracking-[-0.02em]">Complete 32-model price list</h2>
          <p className="mt-2 text-[14px] text-muted-foreground">
            All prices are in Pakistani Rupees (PKR), excluding address-dependent delivery freight.
          </p>
        </div>

        {COLLECTIONS.map((col) => {
          const models = DESIGNS.filter((d) => d.collection === col.slug);
          return (
            <div key={col.slug}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {col.name} ({models.length})
              </h3>
              <div className="mt-3 divide-y divide-border border-y border-border">
                {models.map((m) => (
                  <div
                    key={m.slug}
                    className="flex items-center justify-between gap-4 py-3 text-[14px]"
                  >
                    <div>
                      <Link
                        to="/designs/$slug"
                        params={{ slug: m.slug }}
                        className="font-medium hover:underline"
                      >
                        {m.name}
                      </Link>
                      <span className="ml-3 font-mono text-[11px] text-muted-foreground">
                        {m.dims}
                        {m.isJacuzzi ? " · 4 base jets" : " · Soaking-only"}
                      </span>
                    </div>
                    <span className="font-mono text-[13px]">{pkr(m.price)}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </GuideArticle>
  );
}
