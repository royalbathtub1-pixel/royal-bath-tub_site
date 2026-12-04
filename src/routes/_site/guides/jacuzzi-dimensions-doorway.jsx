import { createFileRoute } from "@tanstack/react-router";
import GuideArticle from "@/components/site/GuideArticle";
import { WHATSAPP_NUMBER } from "@/lib/business";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/jacuzzi-dimensions-doorway")({
  head: () =>
    pageMeta({
      title: "Jacuzzi Dimensions & Doorway Clearance",
      description:
        "Practical guidance for checking bathtub and Jacuzzi dimensions against your bathroom space, doorways, corridors, and stairwells before ordering.",
      path: "/guides/jacuzzi-dimensions-doorway",
    }),
  component: () => (
    <GuideArticle
      slug="jacuzzi-dimensions-doorway"
      eyebrow="Dimensions"
      title="Jacuzzi dimensions & doorway clearance."
      intro="Checking both your bathroom space and the delivery path into your home prevents costly surprises on delivery day. Here are the practical measurements to take before ordering."
      sections={[
        {
          h: "Check the listed model dimensions",
          p: [
            "Every model in our 32-design catalogue has fixed dimensions listed in inches on its product page (for example, 57 × 57 in for Pearl Corner, 66 × 36 in for Sabrin, or 66 × 31 × 45 in for Aqua Corner).",
            "Compare those dimensions against the intended bathroom area, leaving room for wall finishes, taps, and plumbing connections.",
          ],
        },
        {
          h: "Check doorways, corridors, and stairwells",
          p: [
            "A single bathtub measurement does not guarantee access through every doorway or stairwell. Check the clear opening width and height of every door along the route (including main entrance, hallway, and bathroom doors), as well as tight corners, ceiling heights, and stair landings where a tub must turn.",
            "Remember to account for door frames, hinges, and handles that reduce the clear opening.",
          ],
        },
        {
          h: "Confirm fit before ordering",
          p: [
            `If you are unsure whether a specific mould will clear your access route, share your bathroom dimensions and doorway/stair measurements with your contractor and message our team on WhatsApp (${WHATSAPP_NUMBER}) before placing your order.`,
          ],
        },
      ]}
      related={[
        { label: "Corner Jacuzzi guide", to: "/guides/corner-jacuzzi-buying-guide" },
        { label: "Browse designs", to: "/designs" },
        { label: "Contact on WhatsApp", to: "/contact" },
      ]}
    />
  ),
});
