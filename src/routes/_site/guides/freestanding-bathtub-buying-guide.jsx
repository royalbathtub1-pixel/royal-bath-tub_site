import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/freestanding-bathtub-buying-guide")({
  head: () =>
    pageMeta({
      title: "Freestanding Bathtub Buying Guide",
      description:
        "Guide to Royal Bath Tub's four freestanding models: three soaking-only bathtubs (Victoria, Pearl, Swan) and the 4-jet Luna Jacuzzi.",
      path: "/guides/freestanding-bathtub-buying-guide",
    }),
  component: () => (
    <GuideArticle
      slug="freestanding-bathtub-buying-guide"
      eyebrow="Buying guide"
      title="Freestanding bathtub buying guide."
      intro="Our Freestanding Bathtubs collection includes four models: three soaking-only bathtubs and one Jacuzzi-equipped freestanding model. Here is how they differ."
      sections={[
        {
          h: "Soaking-only models vs. Luna",
          p: [
            "Three models in the Freestanding collection—Victoria (63 × 29 in), Pearl (29 × 68 in), and Swan (30 × 67 in)—are soaking-only bathtubs with no jets, no motor, no pillows, and no Jacuzzi accessories or finish customization.",
            "The fourth model, Luna (36 × 71 in), is Jacuzzi-equipped with 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, and hot & cold mixer controls. Luna also supports optional Jacuzzi accessories and up to 2 additional jets (maximum 6 total).",
          ],
        },
        {
          h: "Materials & construction",
          p: [
            `All four freestanding models are built from ${BUSINESS.sheetThickness} sanitary acrylic sheet on a stainless steel frame in our Lahore factory.`,
          ],
        },
        {
          h: "Space & site checks",
          p: [
            "Measure your bathroom floor space as well as all doorways, corridors, and stairwells along the delivery route. Because filled bathtubs carry significant water weight, consult your builder or structural engineer if you have questions about an upper-floor slab.",
            `If you want help confirming which freestanding model fits your room, share your dimensions on WhatsApp (${WHATSAPP_NUMBER}).`,
          ],
        },
        {
          h: "Delivery, installation & warranty",
          p: [
            `Total delivery time is ${BUSINESS.deliveryDays} nationwide across Pakistan, with freight charges quoted separately by delivery address. Royal Bath Tub does not provide installation services. Every model carries a ${BUSINESS.warranty}.`,
          ],
        },
      ]}
      related={[
        { label: "Freestanding designs", to: "/designs", search: { collection: "freestanding" } },
        { label: "Straight Jacuzzi guide", to: "/guides/straight-jacuzzi-buying-guide" },
        { label: "Dimensions & doorway", to: "/guides/jacuzzi-dimensions-doorway" },
        { label: "Contact on WhatsApp", to: "/contact" },
      ]}
    />
  ),
});
