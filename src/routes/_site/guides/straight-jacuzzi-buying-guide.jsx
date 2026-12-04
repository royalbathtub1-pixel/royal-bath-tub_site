import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/straight-jacuzzi-buying-guide")({
  head: () =>
    pageMeta({
      title: "Straight (Rectangular) Jacuzzi Buying Guide",
      description:
        "How to choose among Royal Bath Tub's 12 rectangular Jacuzzi moulds in Pakistan: dimensions, 4-jet base system, included pillows, and optional upgrades.",
      path: "/guides/straight-jacuzzi-buying-guide",
    }),
  component: () => (
    <GuideArticle
      slug="straight-jacuzzi-buying-guide"
      eyebrow="Buying guide"
      title="Straight Jacuzzi buying guide."
      intro="Rectangular Jacuzzis align cleanly along a single bathroom wall. Here is how to compare our 12 rectangular moulds by dimensions, included pillows, and optional upgrades."
      sections={[
        {
          h: "Our 12 rectangular Jacuzzi moulds",
          p: [
            "Royal Bath Tub manufactures 12 rectangular Jacuzzi models, from compact footprints like Mini Seater (59 × 32 in) and Aria (34 × 63 in) to wider models such as Elite (72 × 42 in) and Aurora (46 × 71 in).",
            `Every unit is built from ${BUSINESS.sheetThickness} sanitary acrylic sheet on a stainless steel frame in Lahore.`,
          ],
        },
        {
          h: "Standard 4-jet system & included pillows",
          p: [
            "All 12 rectangular Jacuzzis come with 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, and hot & cold mixer controls.",
            "Several rectangular models include 1 or 2 fixed model-specific pillows as part of their specification (shown on each product page). Pillows are not sold as separate add-ons.",
          ],
        },
        {
          h: "Optional upgrades & finishes",
          p: [
            "You can customize any rectangular Jacuzzi with up to 2 additional jets (Rs. 6,000 each, maximum 6 total jets), a Jacuzzi light (Rs. 7,000), and an air-bubble system (Rs. 50,000). Glossy White is included in the base variant; Glossy Black finish — additional PKR 20,000+; final surcharge confirmed on WhatsApp.",
          ],
        },
        {
          h: "Ordering & delivery",
          p: [
            `Order directly on WhatsApp (${WHATSAPP_NUMBER}) from any product page or your enquiry bag. Total delivery time is ${BUSINESS.deliveryDays} nationwide across Pakistan, with freight quoted separately by delivery address. Installation is not provided. Covered by a ${BUSINESS.warranty}.`,
          ],
        },
      ]}
      related={[
        { label: "Rectangular designs", to: "/designs", search: { collection: "rectangular" } },
        { label: "Accessories & add-ons", to: "/guides/jacuzzi-accessories-add-ons-guide" },
        { label: "Freestanding guide", to: "/guides/freestanding-bathtub-buying-guide" },
        { label: "Contact on WhatsApp", to: "/contact" },
      ]}
    />
  ),
});
