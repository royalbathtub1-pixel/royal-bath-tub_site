import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/delivery-and-ordering-guide")({
  head: () =>
    pageMeta({
      title: "Delivery & Ordering Guide",
      description:
        "How to order a Royal Bath Tub on WhatsApp, 20 working days total delivery time, address-dependent freight quotes, and our no-installation policy.",
      path: "/guides/delivery-and-ordering-guide",
    }),
  component: () => (
    <GuideArticle
      slug="delivery-and-ordering-guide"
      eyebrow="Delivery"
      title="Delivery & ordering guide."
      intro="Everything you need to know about configuring your tub, sending your order on WhatsApp, delivery timelines, and freight charges across Pakistan."
      sections={[
        {
          h: "Ordering on WhatsApp",
          p: [
            "Configure any model on its product page or in the homepage studio. Click \"Order on WhatsApp\" to send a single configured model directly, or add multiple models to your enquiry bag and use \"Send Order on WhatsApp\" to send one consolidated message.",
            `Our official WhatsApp number is ${WHATSAPP_NUMBER}. No online payment, card checkout, or automated web order tracking is used—all order details and updates are handled directly in your WhatsApp conversation.`,
          ],
        },
        {
          h: "Pricing & payment confirmation",
          p: [
            "All 32 models display their current factory-direct customer price in PKR. If you select Glossy Black finish customization on a Jacuzzi model, our team confirms the finish surcharge on WhatsApp.",
            "Confirmed orders follow a 50% advance / 50% balance policy, with payment details shared directly by our team on WhatsApp.",
          ],
        },
        {
          h: "20 working days delivery, freight & wooden-crate packaging",
          p: [
            `${BUSINESS.deliveryDays} total delivery time. Delivery is available nationwide across Pakistan.`,
            "Delivery charges are separate from the product price and depend on your delivery address, quoted on WhatsApp. Shipments outside Lahore require wooden-crate packaging at an additional PKR 6,000 packaging charge (separate from delivery freight).",
          ],
        },
        {
          h: "Cancellation, pre-dispatch approval & defect repair",
          p: [
            "All bathtubs and Jacuzzis are made to order; Royal Bath Tub does not maintain ready stock. Cancellation may be requested only before manufacturing begins. Once manufacturing has started, the order cannot be cancelled or returned.",
            "Before dispatch, Royal Bath Tub confirms the completed order with the customer and obtains satisfaction and approval. If a manufacturing defect is identified, Royal Bath Tub will repair the product.",
          ],
        },
        {
          h: "Installation & warranty",
          p: [
            `Royal Bath Tub does not provide installation services anywhere, including Lahore. Please arrange your own plumber or contractor for site installation. Every unit carries a ${BUSINESS.warranty}.`,
          ],
        },
      ]}
      related={[
        { label: "Prices in Pakistan", to: "/guides/jacuzzi-prices-pakistan" },
        { label: "Cancellation & packaging policy", to: "/cancellation-and-returns" },
        { label: "Installation guide", to: "/guides/jacuzzi-installation-pakistan" },
        { label: "Enquiry bag", to: "/bag" },
        { label: "Browse designs", to: "/designs" },
      ]}
    />
  ),
});
