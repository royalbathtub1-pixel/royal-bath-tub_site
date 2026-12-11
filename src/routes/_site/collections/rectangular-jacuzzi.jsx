import { createFileRoute } from "@tanstack/react-router";
import CollectionPage from "@/components/site/CollectionPage";
import { getCollection } from "@/lib/designs";
import { BUSINESS } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

const COLLECTION = getCollection("rectangular");

export const Route = createFileRoute("/_site/collections/rectangular-jacuzzi")({
  head: () =>
    pageMeta({
      title: "Rectangular Jacuzzi Tubs in Pakistan | 12 Straight Moulds",
      description:
        "Browse all 12 rectangular Jacuzzi models from Royal Bath Tub Lahore, from 59 × 32 to 72 × 42 in. 4 standard base jets (up to 6), 1 HP motor, 3 mm acrylic, 20 working days delivery.",
      path: COLLECTION.path,
      image: COLLECTION.image,
      imageAlt: "Royal Bath Tub rectangular Jacuzzi bathtub collection in Pakistan",
    }),
  component: RectangularCollectionPage,
});

const EDITORIAL_SECTIONS = [
  {
    h: "Choosing a rectangular Jacuzzi",
    p: [
      "Rectangular Jacuzzi bathtubs are designed for straight-wall, alcove, or side-by-side bathroom layouts. Royal Bath Tub manufactures 12 active rectangular Jacuzzi moulds in 3 mm sanitary acrylic on a stainless steel frame in Lahore.",
      "Every rectangular unit is made to order on fixed production moulds, so choosing the right design depends on your available wall length, width, and entry clearance.",
    ],
    links: [
      { label: "Rectangular buying guide", to: "/guides/straight-jacuzzi-buying-guide" },
      { label: "Bathtub manufacturer in Lahore", to: "/bathtub-manufacturer-pakistan" },
    ],
  },
  {
    h: "Available rectangular Jacuzzi dimensions",
    p: [
      "Across the 12 active moulds, lengths span from 59 to 72 inches and widths span from 29 to 46 inches. Compact and narrow footprints include Mini Seater (59 × 32 in), Aria (34 × 63 in), and Izza (66 × 29 in).",
      "Mid-sized moulds include Lira and Fiesta (66 × 32 in), Sabrin (66 × 36 in), Imperial (67 × 36 in), Nova (34 × 67 in), Nexis (67 × 40 in), and Diamond (68 × 34 in), while the largest footprints are Aurora (46 × 71 in) and Elite (72 × 42 in).",
    ],
    links: [
      { label: "Mini Seater (59 × 32 in)", to: "/designs/mini-seater" },
      { label: "Aurora (46 × 71 in)", to: "/designs/aurora" },
      { label: "Elite (72 × 42 in)", to: "/designs/elite" },
    ],
  },
  {
    h: "Compact vs larger rectangular designs",
    p: [
      "All Jacuzzi-capable models include a 1 HP motor, 4 standard base jets, on/off switch, speed control, waterfall, hand shower, hot & cold mixer controls, and a stainless steel frame. Model-specific pillows are included where listed on each design page.",
      "Optional upgrades across all 12 rectangular models include up to 2 additional jets (PKR 6,000 each, maximum 6 jets total), a Jacuzzi light (PKR 7,000), an air-bubble system (PKR 50,000), and Glossy Black finish (additional PKR 20,000+, final surcharge confirmed on WhatsApp).",
    ],
    links: [
      { label: "Pakistan Jacuzzi price guide", to: "/guides/jacuzzi-prices-pakistan" },
      { label: "Freestanding bathtubs", to: "/collections/freestanding-bathtubs" },
    ],
  },
  {
    h: "What to check before ordering",
    p: [
      "Confirm wall-to-wall length, depth from the wall, plumbing drain alignment, and doorway or stairwell clearance before selecting a mould. Custom dimensions outside our 12 active rectangular moulds are not offered.",
      "Delivery takes 20 working days nationwide across Pakistan, with packaging and delivery charges quoted separately based on destination and order requirements. Installation is arranged by the customer's plumber and electrician.",
    ],
    links: [
      { label: "Doorway & dimension guide", to: "/guides/jacuzzi-dimensions-doorway" },
      { label: "Delivery and ordering guide", to: "/guides/delivery-and-ordering-guide" },
    ],
  },
];

const FAQS = [
  {
    q: "Which rectangular Jacuzzi dimensions are available?",
    a: "The 12 active rectangular moulds range from 59 to 72 inches in length and 29 to 46 inches in width, including Mini Seater (59 × 32 in), Aria (34 × 63 in), Izza (66 × 29 in), Lira and Fiesta (66 × 32 in), Sabrin (66 × 36 in), Imperial (67 × 36 in), Nova (34 × 67 in), Nexis (67 × 40 in), Diamond (68 × 34 in), Aurora (46 × 71 in), and Elite (72 × 42 in).",
  },
  {
    q: "How should I measure my bathroom?",
    a: "Measure the straight wall length, available width from the wall, and the narrowest doorway, corridor, or stairwell along the delivery path to ensure the finished mould fits both the bathroom and access route.",
  },
  {
    q: "What motor and jet configuration is included?",
    a: "All Jacuzzi-capable models include a 1 HP motor and 4 standard base jets (expandable by up to 2 additional jets at PKR 6,000 each, maximum 6 jets total), along with waterfall, hand shower, speed control, and mixer controls.",
  },
  {
    q: "Does Royal Bath Tub offer custom dimensions?",
    a: "No. Every rectangular Jacuzzi is manufactured to order on one of our 12 fixed factory moulds. Custom sizing is not available.",
  },
  {
    q: "What is the delivery timeline?",
    a: `Total production and delivery time is ${BUSINESS.deliveryDays} nationwide across Pakistan. Packaging and delivery charges are quoted separately based on the destination and order requirements.`,
  },
];

function RectangularCollectionPage() {
  return (
    <CollectionPage
      collectionSlug="rectangular"
      editorialIntro={`Twelve rectangular Jacuzzi moulds spanning 59 to 72 inches in length and 29 to 46 inches in width. Every rectangular unit includes 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, hot & cold mixer controls, and model-specific included pillows where listed.`}
      highlights={[
        { k: "Models", v: "12 rectangular Jacuzzi moulds" },
        { k: "Base system", v: "4 base jets (up to 6), 1 HP motor, waterfall & shower" },
        { k: "Delivery", v: `${BUSINESS.deliveryDays} total delivery time (freight separate)` },
        { k: "Warranty", v: BUSINESS.warranty },
      ]}
      editorialSections={EDITORIAL_SECTIONS}
      faqs={FAQS}
      guideLinks={[
        { label: "Rectangular buying guide", to: "/guides/straight-jacuzzi-buying-guide" },
        { label: "Jacuzzi prices in Pakistan", to: "/guides/jacuzzi-prices-pakistan" },
        { label: "Dimensions & doorway check", to: "/guides/jacuzzi-dimensions-doorway" },
        { label: "Delivery & ordering guide", to: "/guides/delivery-and-ordering-guide" },
        { label: "Bathtub manufacturer in Lahore", to: "/bathtub-manufacturer-pakistan" },
      ]}
    />
  );
}
