import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/corner-jacuzzi-buying-guide")({
  head: () =>
    pageMeta({
      title: "Corner Jacuzzi Buying Guide",
      description:
        "How to choose among Royal Bath Tub's 16 corner Jacuzzi moulds in Pakistan: dimensions, 4-jet base specification, optional upgrades, and delivery.",
      path: "/guides/corner-jacuzzi-buying-guide",
    }),
  component: () => (
    <GuideArticle
      slug="corner-jacuzzi-buying-guide"
      eyebrow="Buying guide"
      title="Corner Jacuzzi buying guide."
      intro="A corner Jacuzzi uses two adjoining walls, making it a practical choice when a straight wall run is limited. Here is how to compare our 16 corner moulds."
      sections={[
        {
          h: "Our 16 corner Jacuzzi moulds",
          p: [
            "Royal Bath Tub offers 16 corner Jacuzzi models ranging from compact footprints such as Step Corner (40 × 40 in) and Dream Corner (49 × 49 in) up to larger moulds like Milano Corner (63 × 63 in) and Aqua Corner (66 × 31 × 45 in).",
            `Every corner shell is manufactured from ${BUSINESS.sheetThickness} sanitary acrylic sheet on a stainless steel frame in Lahore.`,
          ],
        },
        {
          h: "Standard 4-jet specification & upgrades",
          p: [
            "All 16 corner Jacuzzis include 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, and hot & cold mixer controls. Model-specific pillows are included where listed on the product page.",
            "You can optionally add up to 2 additional jets (Rs. 6,000 each, maximum 6 total jets), a Jacuzzi light (Rs. 7,000), and an air-bubble system (Rs. 50,000), or choose Glossy Black finish — additional PKR 20,000+; final surcharge confirmed on WhatsApp.",
          ],
        },
        {
          h: "Measuring your space",
          p: [
            `Measure both adjoining walls from the corner outward, and check all doorways, corridors, and stair turns along the delivery path. Share your measurements on WhatsApp (${WHATSAPP_NUMBER}) if you want help shortlisting models.`,
          ],
        },
        {
          h: "Delivery & installation",
          p: [
            `Total delivery time is ${BUSINESS.deliveryDays} nationwide across Pakistan, with freight charges quoted separately by delivery address. Royal Bath Tub does not provide installation services anywhere, including Lahore. Products carry a ${BUSINESS.warranty}.`,
          ],
        },
      ]}
      related={[
        { label: "Dimensions & doorway", to: "/guides/jacuzzi-dimensions-doorway" },
        { label: "Corner designs", to: "/designs", search: { collection: "corner" } },
        { label: "Prices guide", to: "/guides/jacuzzi-prices-pakistan" },
      ]}
    />
  ),
});
