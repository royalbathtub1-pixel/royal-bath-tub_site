import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/jacuzzi-installation-pakistan")({
  head: () =>
    pageMeta({
      title: "Jacuzzi Installation in Pakistan",
      description:
        "Site preparation, plumbing, and installation policy for Royal Bath Tub bathtubs and Jacuzzis in Pakistan.",
      path: "/guides/jacuzzi-installation-pakistan",
    }),
  component: () => (
    <GuideArticle
      slug="jacuzzi-installation-pakistan"
      eyebrow="Installation"
      title="Jacuzzi installation in Pakistan."
      intro="Royal Bath Tub manufactures and delivers bathtubs and Jacuzzis nationwide, while site installation is arranged by the customer. Here is what to coordinate before delivery."
      sections={[
        {
          h: "Installation policy",
          p: [
            "Royal Bath Tub does not provide installation services anywhere in Pakistan, including Lahore. Delivery covers bringing the unit to your address; site placement, plumbing, and electrical hookup must be carried out by your own qualified plumber and licensed electrician.",
          ],
        },
        {
          h: "Site & utility coordination",
          p: [
            "Before your unit arrives, have your plumber and electrician review the bathroom layout, hot and cold water supply positions, drain/waste routing, and power connection requirements for Jacuzzi models (which include a 1 HP motor, on/off switch, and speed control).",
            "If your bathroom is on an upper floor or suspended slab, have your builder or structural engineer verify that the floor structure is suitable for a filled tub.",
          ],
        },
        {
          h: "Delivery & warranty",
          p: [
            `Total delivery time is ${BUSINESS.deliveryDays} nationwide, with delivery charges quoted separately by address on WhatsApp (${WHATSAPP_NUMBER}). Units carry a ${BUSINESS.warranty}.`,
          ],
        },
      ]}
      related={[
        { label: "Delivery & ordering", to: "/guides/delivery-and-ordering-guide" },
        { label: "Dimensions & doorway", to: "/guides/jacuzzi-dimensions-doorway" },
        { label: "Maintenance guide", to: "/guides/jacuzzi-maintenance-guide" },
        { label: "Browse designs", to: "/designs" },
      ]}
    />
  ),
});
