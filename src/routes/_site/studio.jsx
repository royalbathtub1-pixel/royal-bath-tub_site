import { createFileRoute, Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import Studio from "@/components/site/Studio";
import Reveal from "@/components/site/Reveal";
import JsonLd from "@/components/site/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";

const JOURNEY_STEPS = [
  {
    index: "01",
    title: "Select a mould",
    body: "Start with one of our five featured moulds below, or browse all 32 fixed moulds across freestanding bathtubs, corner Jacuzzis, and rectangular Jacuzzis.",
    link: { label: "Browse all 32 designs", to: "/designs" },
  },
  {
    index: "02",
    title: "Configure finish & Jacuzzi options",
    body: "Jacuzzi-capable models include 4 standard base jets and a 1 HP motor, with options for Glossy White or Glossy Black finish, up to 2 extra jets (max 6 total), a Jacuzzi light, and an air-bubble system. Soaking-only freestanding tubs (Victoria, Pearl, Swan) exclude jets and finish upgrades.",
    link: { label: "View full price schedule", to: "/guides/jacuzzi-prices-pakistan" },
  },
  {
    index: "03",
    title: "Review the configuration",
    body: `Check your selected dimensions, jet count, and factory-direct PKR total. All shells are built from ${BUSINESS.sheetThickness} sanitary acrylic on a stainless steel frame with a ${BUSINESS.warranty}.`,
    link: { label: "Dimensions & doorway guide", to: "/guides/jacuzzi-dimensions-doorway" },
  },
  {
    index: "04",
    title: "Send enquiry on official WhatsApp",
    body: `Send your configured specification directly to our Lahore factory on WhatsApp (${WHATSAPP_NUMBER}) or add multiple models to your enquiry bag. Total delivery time is ${BUSINESS.deliveryDays} nationwide; packaging and freight are quoted separately.`,
    link: { label: "Delivery & ordering guide", to: "/guides/delivery-and-ordering-guide" },
  },
];

export const Route = createFileRoute("/_site/studio")({
  head: () =>
    pageMeta({
      title: "The Studio | Bathtub & Jacuzzi Configurator",
      description:
        "Configure Royal Bath Tub models with live PKR pricing, eligible finishes, jets and accessories. Send your specification on WhatsApp.",
      path: "/studio",
    }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "The Studio", path: "/studio" },
        ])}
      />
      <div className="shell pt-[96px] lg:pt-[116px]">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">The Studio</span>
        </nav>
      </div>
      <PageIntro
        eyebrow="The studio"
        title="Configure your bathtub or Jacuzzi."
        body="Select a mould, configure eligible finish and Jacuzzi options using factory-direct pricing, review your specification, and send your enquiry directly on official WhatsApp."
      />

      <Studio showHeader={false} pageType="studio" />

      <section className="border-t border-border bg-secondary/40 py-20 lg:py-28">
        <div className="shell">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">How the studio works</p>
              <h2 className="mt-4 max-w-xl text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.95]">
                From mould selection to WhatsApp confirmation.
              </h2>
            </div>
            <p className="max-w-[340px] text-[14px] leading-relaxed text-muted-foreground">
              Every Royal Bath Tub unit is made to order in Lahore. No online card checkout is
              used—our team confirms production slots and delivery freight directly on WhatsApp.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.06} className="border-t border-border pt-6">
                <p className="meta">{step.index}</p>
                <h3 className="mt-3 text-[18px] font-medium tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
                <Link
                  to={step.link.to}
                  className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  {step.link.label} →
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
