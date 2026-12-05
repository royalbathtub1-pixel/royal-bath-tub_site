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
    }),
  component: RectangularCollectionPage,
});

function RectangularCollectionPage() {
  return (
    <CollectionPage
      collectionSlug="rectangular"
      editorialIntro={`Twelve rectangular Jacuzzi moulds from 59 × 32 in to 72 × 42 in. Every rectangular unit includes 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, hot & cold mixer controls, and model-specific included pillows where listed.`}
      highlights={[
        { k: "Models", v: "12 rectangular Jacuzzi moulds" },
        { k: "Base system", v: "4 base jets (up to 6), 1 HP motor, waterfall & shower" },
        { k: "Delivery", v: `${BUSINESS.deliveryDays} total delivery time (freight separate)` },
        { k: "Warranty", v: BUSINESS.warranty },
      ]}
    />
  );
}
