import { createFileRoute, Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/guides/")({
  head: () =>
    pageMeta({
      title: "Jacuzzi & Bathtub Buying Guides",
      description:
        "Buying guides for Jacuzzis and freestanding bathtubs in Pakistan: current prices, dimensions, doorway clearance, accessories, delivery, and warranty from Royal Bath Tub.",
      path: "/guides",
    }),
  component: GuidesIndex,
});

const GUIDES = [
  {
    slug: "jacuzzi-prices-pakistan",
    title: "Jacuzzi prices in Pakistan",
    excerpt:
      "Current factory-direct prices for all 32 Royal Bath Tub models, optional accessory rates, and how WhatsApp ordering works.",
  },
  {
    slug: "corner-jacuzzi-buying-guide",
    title: "Corner Jacuzzi buying guide",
    excerpt:
      "How to choose among our 16 corner Jacuzzi moulds, standard 4-jet specifications, and optional upgrades.",
  },
  {
    slug: "jacuzzi-dimensions-doorway",
    title: "Jacuzzi dimensions & doorway clearance",
    excerpt:
      "How to read listed dimensions and check doorways, corridors, and stairwells before ordering.",
  },
  {
    slug: "straight-jacuzzi-buying-guide",
    title: "Straight Jacuzzi buying guide",
    excerpt:
      "Choosing among our 12 rectangular Jacuzzi moulds: dimensions, standard 4-jet system, and included pillows.",
  },
  {
    slug: "freestanding-bathtub-buying-guide",
    title: "Freestanding bathtub buying guide",
    excerpt:
      "Understanding our four freestanding moulds—three soaking-only bathtubs and the 4-jet Luna Jacuzzi.",
  },
  {
    slug: "jacuzzi-installation-pakistan",
    title: "Jacuzzi installation in Pakistan",
    excerpt:
      "Site preparation, plumbing, and why you should coordinate with a qualified local plumber and electrician.",
  },
  {
    slug: "jacuzzi-maintenance-guide",
    title: "Jacuzzi maintenance guide",
    excerpt:
      "Basic care for 3 mm acrylic shells and what is covered under the 2-year warranty excluding the motor.",
  },
  {
    slug: "delivery-and-ordering-guide",
    title: "Delivery & ordering guide",
    excerpt:
      "How WhatsApp ordering works, 20 working days total delivery time, and address-dependent nationwide freight.",
  },
  {
    slug: "jacuzzi-accessories-add-ons-guide",
    title: "Jacuzzi accessories & add-ons guide",
    excerpt:
      "Jacuzzi light, air-bubble system, additional jets (max 2), finish customization, and model eligibility.",
  },
];

function GuidesIndex() {
  return (
    <>
      <PageIntro
        eyebrow="Guides"
        title="Buying a jacuzzi, plainly."
        body="Practical guides for choosing, sizing, and ordering a bathtub or Jacuzzi from Royal Bath Tub in Pakistan."
      />
      <div className="shell pb-24 lg:pb-32">
        <div className="border-t border-border">
          {GUIDES.map((g, i) => (
            <Reveal key={g.slug}>
              <Link
                to="/guides/$slug"
                params={{ slug: g.slug }}
                className="group flex flex-col gap-3 border-b border-border py-8 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-[clamp(1.4rem,2.6vw,2rem)] tracking-[-0.02em]">{g.title}</h2>
                  <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted-foreground">
                    {g.excerpt}
                  </p>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-foreground">
                  Read →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
