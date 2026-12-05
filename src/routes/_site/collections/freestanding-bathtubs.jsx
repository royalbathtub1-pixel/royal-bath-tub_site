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
    }),
  component: FreestandingCollectionPage,
});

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
    />
  );
}
