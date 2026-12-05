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
    }),
  component: CornerCollectionPage,
});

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
    />
  );
}
