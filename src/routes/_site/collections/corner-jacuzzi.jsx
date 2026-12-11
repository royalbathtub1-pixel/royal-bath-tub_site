import { createFileRoute } from "@tanstack/react-router";
import CollectionPage from "@/components/site/CollectionPage";
import { getCollection } from "@/lib/designs";
import { BUSINESS } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

const COLLECTION = getCollection("corner");

export const Route = createFileRoute("/_site/collections/corner-jacuzzi")({
  head: () =>
    pageMeta({
      title: "Corner Jacuzzi Tubs in Pakistan | 16 Factory-Direct Moulds",
      description:
        "Browse all 16 corner Jacuzzi models from Royal Bath Tub Lahore, from 40 × 40 to 63 × 63 in. 4 standard base jets (up to 6), 1 HP motor, 3 mm acrylic, 20 working days delivery.",
      path: COLLECTION.path,
      image: COLLECTION.image,
      imageAlt: "Royal Bath Tub corner Jacuzzi bathtub collection in Pakistan",
    }),
  component: CornerCollectionPage,
});

const EDITORIAL_SECTIONS = [
  {
    h: "Choosing a corner Jacuzzi for your bathroom",
    p: [
      "Corner Jacuzzi bathtubs are shaped to sit against two perpendicular bathroom walls, making efficient use of corner floor space while keeping the centre of the bathroom open.",
      "Royal Bath Tub manufactures 16 active corner Jacuzzi moulds in 3 mm sanitary acrylic on a stainless steel frame at our Lahore factory, with factory-direct ordering across Pakistan.",
    ],
    links: [
      { label: "Corner Jacuzzi buying guide", to: "/guides/corner-jacuzzi-buying-guide" },
      { label: "Bathtub manufacturer in Lahore", to: "/bathtub-manufacturer-pakistan" },
    ],
  },
  {
    h: "Corner Jacuzzi sizes and mould selection",
    p: [
      "Compact corner options start at Step Corner (40 × 40 in) and Dream Corner (49 × 49 in). Mid-sized square moulds span 52 × 52 in (Niagra Corner) through 55 × 55 in (Prestage Corner), 56 × 56 in (Twin, Ferrari, Delta Corner), 57 × 57 in (Pearl, Optra Corner), 58 × 58 in (Realto Corner), and 59 × 59 in (Super Crown, Sigma, Crown Corner).",
      "Larger and asymmetric corner designs include Linton Classic Corner (60 × 40 in), Milano Corner (63 × 63 in), and Aqua Corner (66 × 31 × 45 in). Because every shell is formed on dedicated tooling, custom dimensions are not offered.",
    ],
    links: [
      { label: "Compact Step Corner (40 × 40 in)", to: "/designs/step-corner" },
      { label: "Milano Corner (63 × 63 in)", to: "/designs/milano-corner" },
    ],
  },
  {
    h: "Standard Jacuzzi system and available upgrades",
    p: [
      "All Jacuzzi-capable models include a 1 HP motor, 4 standard base jets, on/off switch, speed control, waterfall, hand shower, hot & cold mixer controls, and a stainless steel frame, plus model-specific included pillows where listed.",
      "Optional upgrades include up to 2 additional jets (PKR 6,000 each, maximum 6 jets total), a Jacuzzi light (PKR 7,000), an air-bubble system (PKR 50,000), and Glossy Black finish (additional PKR 20,000+, final surcharge confirmed on WhatsApp).",
    ],
    links: [
      { label: "Accessories & add-ons guide", to: "/guides/jacuzzi-accessories-add-ons-guide" },
      { label: "Compare rectangular Jacuzzis", to: "/collections/rectangular-jacuzzi" },
    ],
  },
  {
    h: "Measuring your bathroom before ordering",
    p: [
      "Measure both adjacent walls from the corner outward and verify there is clear space for entry and plumbing access. Also measure doorways, corridors, and stairwells along the delivery route.",
      "Royal Bath Tub does not provide installation anywhere in Pakistan, so your plumber and electrician handle site placement, water supply, drain, and electrical connection.",
    ],
    links: [
      { label: "Installation preparation guide", to: "/guides/jacuzzi-installation-pakistan" },
      { label: "Delivery and ordering guide", to: "/guides/delivery-and-ordering-guide" },
    ],
  },
];

const FAQS = [
  {
    q: "What size corner Jacuzzi should I choose?",
    a: "Measure both perpendicular walls from the corner and check doorway clearance. Compact bathrooms often fit Step Corner (40 × 40 in) or Dream Corner (49 × 49 in), medium layouts suit 52 × 52 to 59 × 59 in moulds, and larger spaces accommodate Linton Classic Corner (60 × 40 in), Milano Corner (63 × 63 in), or Aqua Corner (66 × 31 × 45 in).",
  },
  {
    q: "How many jets are included?",
    a: "All 16 corner Jacuzzi models include 4 standard base jets. You can optionally add 1 or 2 additional jets at PKR 6,000 per jet for a maximum of 6 jets total.",
  },
  {
    q: "Does every Jacuzzi include a motor?",
    a: "Yes. All Jacuzzi-capable models include a 1 HP motor. (Only the three soaking-only freestanding bathtubs—Victoria, Pearl and Swan—do not include a motor or Jacuzzi jet system.)",
  },
  {
    q: "Can I order a custom corner Jacuzzi size?",
    a: "No. All 16 corner Jacuzzi designs are made to order using fixed factory moulds. Custom dimensions are not available.",
  },
  {
    q: "How long does delivery take?",
    a: `Total production and delivery time is ${BUSINESS.deliveryDays} across Pakistan from order confirmation. Packaging and delivery charges are quoted separately based on the destination and order requirements.`,
  },
];

function CornerCollectionPage() {
  return (
    <CollectionPage
      collectionSlug="corner"
      editorialIntro={`Sixteen corner Jacuzzi moulds from 40 × 40 in to 63 × 63 in (including Aqua Corner at 66 × 31 × 45 in). Every corner model includes 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, and hot & cold mixer controls.`}
      highlights={[
        { k: "Models", v: "16 corner Jacuzzi moulds" },
        { k: "Base system", v: "4 base jets (up to 6), 1 HP motor, waterfall & shower" },
        { k: "Delivery", v: `${BUSINESS.deliveryDays} total delivery time (freight separate)` },
        { k: "Warranty", v: BUSINESS.warranty },
      ]}
      editorialSections={EDITORIAL_SECTIONS}
      faqs={FAQS}
      guideLinks={[
        { label: "Corner Jacuzzi buying guide", to: "/guides/corner-jacuzzi-buying-guide" },
        { label: "Accessories & add-ons guide", to: "/guides/jacuzzi-accessories-add-ons-guide" },
        { label: "Installation guide", to: "/guides/jacuzzi-installation-pakistan" },
        { label: "Delivery & ordering guide", to: "/guides/delivery-and-ordering-guide" },
        { label: "Bathtub manufacturer in Lahore", to: "/bathtub-manufacturer-pakistan" },
      ]}
    />
  );
}
