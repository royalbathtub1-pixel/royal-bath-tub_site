import { createFileRoute, Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import Reveal from "@/components/site/Reveal";
import JsonLd from "@/components/site/JsonLd";
import { Image } from "@/components/ui/image";
import { pageMeta, localBusinessLd } from "@/lib/seo";
import { WORKSHOP_IMAGE } from "@/lib/designs";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/_site/about")({
  head: () =>
    pageMeta({
      title: "About Royal Bath Tub | Jacuzzi & Bathtub Manufacturer in Lahore",
      description:
        "Established in 2009, Royal Bath Tub manufactures 32 fixed-mould bathtub and Jacuzzi designs in Lahore, with 3 mm acrylic and delivery across Pakistan.",
      path: "/about",
      image: WORKSHOP_IMAGE,
      imageAlt: "Royal Bath Tub manufacturing workshop in Lahore",
    }),
  component: AboutPage,
});

const STATS = [
  { k: BUSINESS.foundedYear, v: "Established in Lahore" },
  { k: "32", v: "Active moulds (4 / 16 / 12)" },
  { k: "20", v: "Working days total delivery time" },
  { k: "2 yr", v: "Warranty, excluding motor" },
];

const PRINCIPLES = [
  {
    index: "01",
    title: `${BUSINESS.sheetThickness} sanitary acrylic sheet`,
    body: `Tubs are built from ${BUSINESS.sheetThickness} sanitary acrylic sheet in our Lahore workshop, formed across our 32 active moulds.`,
  },
  {
    index: "02",
    title: "Stainless steel frame",
    body: "Every bathtub and Jacuzzi sits on a stainless steel frame designed to support the shell.",
  },
  {
    index: "03",
    title: "Factory-mounted Jacuzzi base",
    body: "Every Jacuzzi-capable model includes 4 standard base jets (expandable up to 6), a 1 HP motor, on/off switch, speed control, waterfall, hand shower, and hot & cold mixer controls.",
  },
  {
    index: "04",
    title: "Factory-direct, no showroom",
    body: "We operate directly from our Bedian Road, Lahore factory with no separate retail showroom or dealer layer. Orders and delivery quotes are confirmed directly on WhatsApp.",
  },
];

function AboutPage() {
  return (
    <>
      <JsonLd data={localBusinessLd()} />
      <PageIntro
        eyebrow="Our story"
        title={`Royal Bath Tub: Bathtub & Jacuzzi manufacturer in Lahore since ${BUSINESS.foundedYear}.`}
        body="32 active moulds across freestanding bathtubs, corner Jacuzzis, and rectangular Jacuzzis—made to order on Bedian Road, Lahore."
      />

      <div className="shell pb-24 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden bg-secondary">
              <Image
                src={WORKSHOP_IMAGE}
                alt="Royal Bath Tub manufacturing workshop in Lahore"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-center">
              <p className="text-[15px] leading-[1.8] text-muted-foreground">
                Royal Bath Tub operates from our manufacturing facility on Bedian Road, Dera
                Chahal, Lahore. There is no separate showroom or display centre. Every unit is
                made to order using one of our 32 fixed mould sizes. Custom dimensions are not
                offered.
              </p>
              <p className="mt-5 text-[15px] leading-[1.8] text-muted-foreground">
                Explore our{" "}
                <Link
                  to="/collections/corner-jacuzzi"
                  className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                >
                  corner Jacuzzis
                </Link>
                ,{" "}
                <Link
                  to="/collections/rectangular-jacuzzi"
                  className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                >
                  rectangular Jacuzzis
                </Link>
                , and{" "}
                <Link
                  to="/collections/freestanding-bathtubs"
                  className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                >
                  freestanding bathtubs
                </Link>
                . Total delivery time is {BUSINESS.deliveryDays} nationwide across Pakistan, with
                delivery charges quoted separately based on your delivery address. Installation is
                not provided. Every unit carries a {BUSINESS.warranty}. See our{" "}
                <Link
                  to="/guides/delivery-and-ordering-guide"
                  className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                >
                  delivery and ordering guide
                </Link>{" "}
                or{" "}
                <Link
                  to="/contact"
                  className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                >
                  contact the Lahore factory
                </Link>{" "}
                on WhatsApp. You can also review our{" "}
                <Link
                  to="/bathtub-manufacturer-pakistan"
                  className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                >
                  bathtub manufacturing process in Pakistan
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-px border-y border-border bg-border lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.k} className="bg-background px-5 py-8 sm:px-6">
              <p className="font-display text-[clamp(2rem,3vw,3rem)] leading-none tracking-[-0.04em]">
                {s.k}
              </p>
              <p className="mt-3 max-w-[20ch] text-[12px] leading-relaxed text-muted-foreground">
                {s.v}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="max-w-[24ch] text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[0.95]">
            Built factory-direct in Lahore.
          </h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <Reveal key={p.index}>
                <span className="font-mono text-[11px] text-muted-foreground">{p.index}</span>
                <h3 className="mt-3 text-[19px] tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-border pt-10">
          <Link to="/designs" className="btn btn-ink">
            Browse the catalogue
          </Link>
        </div>
      </div>
    </>
  );
}
