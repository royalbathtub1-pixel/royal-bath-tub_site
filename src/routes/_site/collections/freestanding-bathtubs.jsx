import { createFileRoute } from "@tanstack/react-router";
import CollectionPage from "@/components/site/CollectionPage";
import { getCollection } from "@/lib/designs";
import { BUSINESS } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

const COLLECTION = getCollection("freestanding");

export const Route = createFileRoute("/_site/collections/freestanding-bathtubs")({
  head: () =>
    pageMeta({
      title: "Freestanding Bathtubs in Pakistan | Victoria, Pearl, Swan & Luna",
      description:
        "Browse all 4 freestanding bathtubs from Royal Bath Tub Lahore: soaking-only models (Victoria, Pearl, Swan) and the 4-jet Luna Jacuzzi. 3 mm acrylic, 20 working days delivery.",
      path: COLLECTION.path,
      image: COLLECTION.image,
      imageAlt: "Royal Bath Tub freestanding acrylic bathtub collection in Pakistan",
    }),
  component: FreestandingCollectionPage,
});

const EDITORIAL_SECTIONS = [
  {
    h: "Choosing a freestanding bathtub",
    p: [
      "A freestanding bathtub sits directly on the finished bathroom floor without a tiled enclosure, making it suitable for bathrooms with open floor space around the perimeter. Every Royal Bath Tub freestanding mould is formed from 3 mm sanitary acrylic sheet on a stainless steel frame in our Lahore factory.",
      "Because all units are made to order on fixed production tooling, selecting a freestanding bathtub starts with choosing one of our four active moulds rather than specifying custom dimensions.",
    ],
    links: [
      { label: "Bathtub manufacturer in Lahore", to: "/bathtub-manufacturer-pakistan" },
      { label: "Freestanding buying guide", to: "/guides/freestanding-bathtub-buying-guide" },
    ],
  },
  {
    h: "Soaking-only vs Jacuzzi freestanding models",
    p: [
      "Victoria, Pearl and Swan are soaking-only freestanding bathtubs and do not include a motor or Jacuzzi jet system. They are intended for quiet soaking and do not support optional jets, pillows, or Jacuzzi accessories.",
      "Luna is the fourth freestanding model and includes a 1 HP motor, 4 standard base jets (expandable up to 6 total at PKR 6,000 per extra jet), on/off switch, speed control, waterfall, hand shower, and hot & cold mixer controls.",
    ],
    links: [
      { label: "View Victoria (63 × 29 in)", to: "/designs/victoria" },
      { label: "View Luna Jacuzzi (36 × 71 in)", to: "/designs/luna" },
    ],
  },
  {
    h: "Available freestanding bathtub sizes",
    p: [
      "The four active freestanding moulds cover distinct footprints: Victoria (63 × 29 in), Pearl (29 × 68 in), Swan (30 × 67 in), and Luna (36 × 71 in). Comparing both length and width helps match the tub to your bathroom proportions.",
      "If your bathroom layout suits a built-in wall or corner footprint instead of an open-floor tub, compare our Corner Jacuzzi collection or Rectangular Jacuzzi tubs.",
    ],
    links: [
      { label: "Corner Jacuzzi collection", to: "/collections/corner-jacuzzi" },
      { label: "Rectangular Jacuzzi tubs", to: "/collections/rectangular-jacuzzi" },
    ],
  },
  {
    h: "Things to measure before ordering",
    p: [
      "Measure the finished floor area where the tub will stand, leaving clearance for cleaning and plumbing access. Also check bathroom doorways, corridors, and stairwells along the delivery path to confirm the selected mould can pass through.",
      "Royal Bath Tub does not provide installation, so have your plumber confirm drain and water supply positions before delivery. Packaging and delivery charges are quoted separately based on destination and order requirements.",
    ],
    links: [
      { label: "Doorway & dimension guide", to: "/guides/jacuzzi-dimensions-doorway" },
      { label: "Delivery and ordering guide", to: "/guides/delivery-and-ordering-guide" },
    ],
  },
];

const FAQS = [
  {
    q: "What is the difference between a freestanding bathtub and a freestanding Jacuzzi?",
    a: "A soaking-only freestanding bathtub (Victoria, Pearl, or Swan) has no jets, no motor, and no electrical hookup. A freestanding Jacuzzi (Luna) includes a 1 HP motor, 4 standard base jets (expandable up to 6), waterfall, hand shower, and mixer controls.",
  },
  {
    q: "Which freestanding models are soaking-only?",
    a: "Victoria (63 × 29 in), Pearl (29 × 68 in), and Swan (30 × 67 in) are soaking-only freestanding bathtubs and do not include a motor or Jacuzzi jet system.",
  },
  {
    q: "Does Royal Bath Tub offer custom bathtub dimensions?",
    a: "No. Every bathtub is manufactured to order from our 4 fixed freestanding moulds (or 32 fixed moulds across all collections). Custom sizes are not offered.",
  },
  {
    q: "How do I select the right freestanding bathtub size?",
    a: "Measure both your available bathroom floor space and the doorways or stairwells on the delivery route, then compare against the exact mould dimensions: Victoria (63 × 29 in), Swan (30 × 67 in), Pearl (29 × 68 in), or Luna (36 × 71 in).",
  },
  {
    q: "What is the delivery timeline?",
    a: `Total production and delivery time is ${BUSINESS.deliveryDays} nationwide across Pakistan from order confirmation. Packaging and delivery charges are quoted separately based on destination and order requirements.`,
  },
];

function FreestandingCollectionPage() {
  return (
    <CollectionPage
      collectionSlug="freestanding"
      editorialIntro={`Four freestanding moulds cast in ${BUSINESS.sheetThickness} sanitary acrylic sheet on a stainless steel frame in Lahore. Victoria (63 × 29 in), Pearl (29 × 68 in), and Swan (30 × 67 in) are soaking-only bathtubs, while Luna (36 × 71 in) includes a 4-jet Jacuzzi system and supports optional Jacuzzi upgrades.`}
      highlights={[
        { k: "Models", v: "4 moulds (3 soaking-only + Luna 4-jet Jacuzzi)" },
        { k: "Sheet & frame", v: `${BUSINESS.sheetThickness} acrylic sheet, stainless steel frame` },
        { k: "Delivery", v: `${BUSINESS.deliveryDays} total delivery time (freight separate)` },
        { k: "Warranty", v: BUSINESS.warranty },
      ]}
      editorialSections={EDITORIAL_SECTIONS}
      faqs={FAQS}
      guideLinks={[
        { label: "Freestanding buying guide", to: "/guides/freestanding-bathtub-buying-guide" },
        { label: "Dimensions & doorway check", to: "/guides/jacuzzi-dimensions-doorway" },
        { label: "Delivery & ordering guide", to: "/guides/delivery-and-ordering-guide" },
        { label: "Bathtub manufacturer in Lahore", to: "/bathtub-manufacturer-pakistan" },
      ]}
    />
  );
}
