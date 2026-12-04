import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { ADDONS, EXTRA_JET_PRICE } from "@/lib/pricing";
import { pkr } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/jacuzzi-accessories-add-ons-guide")({
  head: () =>
    pageMeta({
      title: "Jacuzzi Accessories & Add-ons Guide",
      description:
        "Guide to Royal Bath Tub Jacuzzi options: 4 standard base jets, up to 2 additional jets, Jacuzzi light, air-bubble system, finish customization, and model eligibility.",
      path: "/guides/jacuzzi-accessories-add-ons-guide",
    }),
  component: () => (
    <GuideArticle
      slug="jacuzzi-accessories-add-ons-guide"
      eyebrow="Accessories"
      title="Jacuzzi accessories & add-ons guide."
      intro="Every Jacuzzi-capable model comes with a complete standard system and supports specific optional upgrades. Here is what is included, what can be added, and which models are eligible."
      sections={[
        {
          h: "What comes standard on every Jacuzzi",
          p: [
            "All 29 Jacuzzi-capable models (16 Corner Jacuzzis, 12 Rectangular Jacuzzis, and Luna in the Freestanding collection) include 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, and hot & cold mixer controls.",
            "Where a model includes pillows, those pillows are fixed model-specific features shown on the product page—they are not sold as separate add-ons.",
          ],
        },
        {
          h: "Additional jets (maximum 2)",
          p: [
            `You can add 1 or 2 additional jets at ${pkr(EXTRA_JET_PRICE)} per jet (Rs. 6,000 for 1 extra jet, Rs. 12,000 for 2 extra jets). Because every Jacuzzi starts with 4 standard base jets, the maximum installed total is 6 jets.`,
          ],
        },
        {
          h: "Jacuzzi light & air-bubble system",
          p: [
            `Two toggleable accessories are available on Jacuzzi-capable models: ${ADDONS.map((a) => `${a.name} (${pkr(a.price)})`).join(" and ")}.`,
            "Both options can be selected directly on the product page or in the homepage studio and are included in your WhatsApp order summary.",
          ],
        },
        {
          h: "Finish customization",
          p: [
            "For Jacuzzi models, Glossy White is included in the base variant. Glossy Black finish customization is available as an option, with its surcharge confirmed directly on WhatsApp.",
          ],
        },
        {
          h: "Soaking-only models",
          p: [
            `The three soaking-only freestanding models—Victoria, Pearl, and Swan—do not support Jacuzzi jets, pillows, air-bubble systems, Jacuzzi lights, or Jacuzzi finish customization. For questions on any configuration, message us on WhatsApp (${WHATSAPP_NUMBER}). Delivery is ${BUSINESS.deliveryDays} nationwide.`,
          ],
        },
      ]}
      related={[
        { label: "Prices in Pakistan", to: "/guides/jacuzzi-prices-pakistan" },
        { label: "Straight Jacuzzi guide", to: "/guides/straight-jacuzzi-buying-guide" },
        { label: "Browse designs", to: "/designs" },
        { label: "Contact on WhatsApp", to: "/contact" },
      ]}
    />
  ),
});
