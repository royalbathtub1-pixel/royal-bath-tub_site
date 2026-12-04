import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/jacuzzi-maintenance-guide")({
  head: () =>
    pageMeta({
      title: "Jacuzzi Maintenance Guide",
      description:
        "General care for 3 mm acrylic bathtubs and Jacuzzis, and warranty coverage details from Royal Bath Tub.",
      path: "/guides/jacuzzi-maintenance-guide",
    }),
  component: () => (
    <GuideArticle
      slug="jacuzzi-maintenance-guide"
      eyebrow="Maintenance"
      title="Jacuzzi maintenance guide."
      intro="Simple day-to-day care helps keep your 3 mm sanitary acrylic shell clean and your Jacuzzi components in good condition."
      sections={[
        {
          h: "Routine surface care",
          p: [
            `Our tubs are manufactured from ${BUSINESS.sheetThickness} sanitary acrylic sheet. After use, drain the tub and rinse with clean water, then wipe gently with a soft cloth.`,
            "Avoid abrasive powders, scouring pads, or harsh solvents that can scratch or dull the acrylic surface.",
          ],
        },
        {
          h: "Jacuzzi components",
          p: [
            "Keep the motor access area clear and dry so a technician can inspect or service the pump if needed. Do not run the Jacuzzi pump without water covering the jets.",
          ],
        },
        {
          h: "Warranty coverage",
          p: [
            `Every Royal Bath Tub unit carries a ${BUSINESS.warranty}. For warranty questions or support, message our team directly on WhatsApp (${WHATSAPP_NUMBER}).`,
          ],
        },
      ]}
      related={[
        { label: "Installation guide", to: "/guides/jacuzzi-installation-pakistan" },
        { label: "Accessories & add-ons", to: "/guides/jacuzzi-accessories-add-ons-guide" },
        { label: "Contact the factory", to: "/contact" },
      ]}
    />
  ),
});
