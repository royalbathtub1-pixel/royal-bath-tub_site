import { createFileRoute, Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import JsonLd from "@/components/site/JsonLd";
import { Image } from "@/components/ui/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pageMeta, localBusinessLd, breadcrumbLd, faqPageLd } from "@/lib/seo";
import { COLLECTIONS, HERO_IMAGE, JET_IMAGE, WORKSHOP_IMAGE } from "@/lib/designs";
import { BUSINESS, WHATSAPP_NUMBER, waLink } from "@/lib/business";
import { trackWhatsAppClick } from "@/lib/analytics";
import { pkr } from "@/lib/format";

const PAGE_PATH = "/bathtub-manufacturer-pakistan";
const PAGE_TITLE = "Bathtub Manufacturer in Pakistan | Royal Bath Tub Lahore";
const PAGE_DESCRIPTION =
  "Royal Bath Tub manufactures acrylic bathtubs and Jacuzzis in Lahore, Pakistan. Explore 32 fixed-mould designs, factory-direct ordering and nationwide delivery.";

export const Route = createFileRoute("/_site/bathtub-manufacturer-pakistan")({
  head: () =>
    pageMeta({
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      path: PAGE_PATH,
      image: WORKSHOP_IMAGE,
      imageAlt: "Royal Bath Tub acrylic bathtub and Jacuzzi manufacturing workshop in Lahore",
    }),
  component: BathtubManufacturerPage,
});

const MANUFACTURER_FAQS = [
  {
    q: "Is Royal Bath Tub a manufacturer or reseller?",
    a: `Royal Bath Tub is a manufacturer based on Bedian Road, Dera Chahal, Lahore, operating since ${BUSINESS.foundedYear}. We produce bathtubs and Jacuzzis directly at our Lahore factory and do not operate a public showroom or retail display centre.`,
  },
  {
    q: "Where is the bathtub factory located?",
    a: `Our manufacturing facility is at ${BUSINESS.factoryAddress} (${BUSINESS.postalCode}). Because there is no public showroom, factory visits are arranged by appointment via WhatsApp (${WHATSAPP_NUMBER}).`,
  },
  {
    q: "Do you manufacture bathtubs in custom sizes?",
    a: "No. Every bathtub and Jacuzzi is made to order using one of our 32 existing fixed mould sizes. Custom dimensions outside those 32 moulds are not offered.",
  },
  {
    q: "How many bathtub and Jacuzzi designs are available?",
    a: "We manufacture 32 active designs across three collections: 4 freestanding bathtubs (3 soaking-only models and 1 freestanding Jacuzzi), 16 corner Jacuzzi moulds, and 12 rectangular Jacuzzi moulds.",
  },
  {
    q: "Which materials are used in manufacturing?",
    a: `All shells are formed from ${BUSINESS.sheetThickness} sanitary acrylic sheet and supported by a stainless steel frame. Jacuzzi-capable models (Luna, 16 corner, and 12 rectangular designs) generally start with 4 base jets and may be extended up to 6 jets where supported; motor configuration varies by model, so confirm the specifications for your selected design. Soaking-only freestanding models (Victoria, Pearl, and Swan) do not include jets or a motor.`,
  },
  {
    q: "Do you deliver outside Lahore?",
    a: "Yes. Nationwide delivery is available across Pakistan. Packaging and delivery charges are quoted separately based on the destination and order requirements.",
  },
  {
    q: "How long does an order take?",
    a: `Total production and delivery time is ${BUSINESS.deliveryDays} from order confirmation, as all units are made to order rather than held as ready stock.`,
  },
  {
    q: "Do you provide installation?",
    a: "No. Royal Bath Tub does not provide installation services anywhere in Pakistan, including Lahore. Customers arrange their own qualified plumber and electrician for site placement, plumbing, and electrical connection.",
  },
  {
    q: "What are the payment terms?",
    a: `Orders are confirmed directly on WhatsApp (${WHATSAPP_NUMBER}) with a 50% advance payment to begin manufacturing and the remaining 50% balance payable on delivery.`,
  },
  {
    q: "What does the warranty cover?",
    a: `Every unit carries a ${BUSINESS.warranty}.`,
  },
];

const COLLECTION_SUMMARIES = {
  freestanding:
    "Four freestanding moulds: three soaking-only bathtubs (Victoria, Pearl, Swan) without jets or a motor, and Luna, a freestanding Jacuzzi model.",
  corner:
    "Sixteen corner Jacuzzi moulds from 40 × 40 to 63 × 63 inches, generally starting with four base jets (up to six where supported). Motor configuration varies by model.",
  rectangular:
    "Twelve rectangular Jacuzzi moulds from 59 × 32 to 72 × 42 inches, generally starting with four base jets (up to six where supported). Motor configuration varies by model.",
};

const KEY_SPECS = [
  { k: "Established", v: `${BUSINESS.foundedYear} · Lahore` },
  { k: "Active moulds", v: "32 fixed mould sizes" },
  { k: "Shell & frame", v: `${BUSINESS.sheetThickness} sanitary acrylic · Stainless steel frame` },
  { k: "Delivery", v: `${BUSINESS.deliveryDays} across Pakistan` },
  { k: "Warranty", v: BUSINESS.warranty },
  { k: "Showroom", v: "No public showroom · Factory visits by appointment" },
];

function BathtubManufacturerPage() {
  const waHref = waLink(
    "Hello Royal Bath Tub, I would like to discuss a factory-direct bathtub or Jacuzzi order."
  );

  return (
    <>
      <JsonLd data={localBusinessLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Bathtub Manufacturer in Pakistan", path: PAGE_PATH },
        ])}
      />
      <JsonLd data={faqPageLd(MANUFACTURER_FAQS)} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-background pt-[112px] pb-16 sm:pt-[132px] lg:pt-[148px] lg:pb-24">
        <div className="shell">
          <p className="eyebrow">
            Lahore factory · Established {BUSINESS.foundedYear}
          </p>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h1 className="font-display text-[clamp(2.3rem,4.8vw,4.25rem)] font-medium leading-[0.94] tracking-[-0.035em]">
                Bathtub &amp; Jacuzzi manufacturer in Lahore, Pakistan.
              </h1>
              <p className="mt-6 max-w-[48ch] text-[15px] leading-[1.75] text-muted-foreground sm:text-[16px]">
                Since {BUSINESS.foundedYear}, Royal Bath Tub has manufactured acrylic bathtubs and
                Jacuzzis at our Bedian Road, Lahore facility. Every unit is made to order from 32
                fixed mould sizes in {BUSINESS.sheetThickness} sanitary acrylic on a stainless steel
                support frame, with nationwide delivery across Pakistan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/designs" className="btn btn-signal">
                  Explore bathtub designs
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      buttonLocation: "manufacturer_hero",
                      pageType: "manufacturer",
                      enquiryContext: "manufacturer_inquiry",
                    })
                  }
                  className="btn btn-ghost"
                >
                  Discuss your requirements on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden bg-secondary">
                <Image
                  src={WORKSHOP_IMAGE}
                  alt="Royal Bath Tub acrylic bathtub and Jacuzzi manufacturing workshop in Lahore"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why buy directly from the manufacturer */}
      <section className="border-t border-border py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">01 · Factory-direct model</p>
            <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.96]">
              Built and ordered directly from our Lahore factory.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-[56ch] text-[15px] leading-[1.8] text-muted-foreground">
              Royal Bath Tub operates directly from our manufacturing workshop on Bedian Road, Dera
              Chahal, Lahore. We do not maintain a public showroom or retail display centre; instead,
              homeowners, builders, and contractors work directly with our factory team to select a
              mould, confirm specifications, and schedule production.
            </p>
            <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.8] text-muted-foreground">
              Dealing directly with the factory gives you clear mould dimensions, transparent
              model-by-model PKR pricing, and direct pre-dispatch confirmation on WhatsApp before
              your unit leaves Lahore.
            </p>

            <div className="mt-10 grid gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-2">
              {KEY_SPECS.map((item) => (
                <div key={item.k}>
                  <p className="meta">{item.k}</p>
                  <p className="mt-1.5 text-[14px]">{item.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Manufacturing range (32 fixed moulds) */}
      <section className="border-t border-border bg-secondary/40 py-20 lg:py-28">
        <div className="shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">02 · Manufacturing range</p>
              <h2 className="mt-4 max-w-[20ch] text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.96]">
                32 fixed-mould designs across three collections.
              </h2>
            </div>
            <p className="max-w-[40ch] text-[14px] leading-relaxed text-muted-foreground">
              Each collection is produced from dedicated factory moulds—4 freestanding bathtubs, 16
              corner Jacuzzis, and 12 rectangular Jacuzzis.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {COLLECTIONS.map((c) => (
              <Reveal key={c.slug}>
                <Link to={c.path} className="group block">
                  <div className="overflow-hidden bg-secondary">
                    <Image
                      src={c.image}
                      alt={`${c.name} manufactured by Royal Bath Tub in Lahore`}
                      className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="text-[19px] font-medium tracking-[-0.02em]">{c.name}</h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {c.moulds} moulds
                    </span>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                    {COLLECTION_SUMMARIES[c.slug] || c.blurb}
                  </p>
                  <p className="mt-2 text-[12.5px] text-foreground underline decoration-border underline-offset-4 group-hover:decoration-foreground">
                    Explore {c.name.toLowerCase()} (from {pkr(c.from)})
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. Materials, construction & made-to-order fixed moulds */}
      <section className="border-t border-border py-20 lg:py-28">
        <div className="shell grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="overflow-hidden bg-secondary">
              <Image
                src={JET_IMAGE}
                alt="Jacuzzi water jet fitting on 3 mm sanitary acrylic shell"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <p className="mt-4 text-[12.5px] text-muted-foreground">
              Jacuzzi-capable models (Luna, 16 corner, and 12 rectangular designs) generally start
              with 4 base jets and may be extended up to 6 jets where supported. Motor configuration
              varies by model; confirm the specifications for your selected design. Soaking-only
              freestanding models (Victoria, Pearl, and Swan) exclude jets and a motor.
            </p>
          </div>

          <div className="space-y-10 lg:col-span-7 lg:pl-6">
            <div>
              <p className="eyebrow">03 · Materials &amp; construction</p>
              <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02]">
                {BUSINESS.sheetThickness} sanitary acrylic on a stainless steel frame.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                Every bathtub and Jacuzzi shell is formed using {BUSINESS.sheetThickness} sanitary
                acrylic sheet and mounted on a stainless steel support frame. Soaking-only
                freestanding models (Victoria, Pearl, and Swan) have no jets or motor, while Luna
                and our 28 corner and rectangular Jacuzzi models are factory-built as Jacuzzi units
                generally starting with 4 base jets (up to 6 where supported).
              </p>
            </div>

            <div className="border-t border-border pt-8">
              <p className="eyebrow">04 · Made-to-order process</p>
              <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02]">
                Fixed mould sizes, made to order.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
                Royal Bath Tub does not hold ready stock. Once you confirm a model, finish, and any
                optional Jacuzzi accessories, your unit is manufactured to order in our Lahore
                factory. Because every shell is formed on dedicated production tooling, customers
                choose from our 32 existing mould dimensions—custom sizes are not offered.
              </p>
              <p className="mt-4 text-[14px] text-muted-foreground">
                Compare model prices in our{" "}
                <Link
                  to="/guides/jacuzzi-prices-pakistan"
                  className="underline decoration-border underline-offset-4 hover:text-foreground"
                >
                  Pakistan price guide
                </Link>{" "}
                or read{" "}
                <Link
                  to="/about"
                  className="underline decoration-border underline-offset-4 hover:text-foreground"
                >
                  our factory story
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 & 7. Ordering, nationwide delivery & warranty */}
      <section className="border-t border-border bg-secondary/40 py-20 lg:py-28">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">05 · Ordering &amp; nationwide delivery</p>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02]">
              {BUSINESS.deliveryDays} across Pakistan.
            </h2>
            <ul className="mt-6 space-y-3 text-[14.5px] leading-[1.75] text-muted-foreground">
              <li>
                <strong className="font-medium text-foreground">Timeline:</strong> Total production
                and delivery time is {BUSINESS.deliveryDays} from order confirmation.
              </li>
              <li>
                <strong className="font-medium text-foreground">Payment terms:</strong> 50% advance
                to begin manufacturing, with the remaining 50% balance due on delivery.
              </li>
              <li>
                <strong className="font-medium text-foreground">Freight &amp; packaging:</strong>{" "}
                Packaging and delivery charges are quoted separately based on the destination and
                order requirements.
              </li>
              <li>
                <strong className="font-medium text-foreground">Installation policy:</strong> Royal
                Bath Tub does not provide installation anywhere, including Lahore. Your own plumber
                and electrician handle site placement and hookup.
              </li>
            </ul>
            <p className="mt-5 text-[14px] text-muted-foreground">
              Full details:{" "}
              <Link
                to="/guides/delivery-and-ordering-guide"
                className="underline decoration-border underline-offset-4 hover:text-foreground"
              >
                Delivery &amp; ordering guide
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-border lg:pl-10">
            <p className="eyebrow">06 · Warranty &amp; after-sales</p>
            <h2 className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.02]">
              2-year warranty, excluding motor.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.8] text-muted-foreground">
              Every bathtub and Jacuzzi manufactured by Royal Bath Tub carries a{" "}
              {BUSINESS.warranty}. Before dispatch from our Lahore factory, our team confirms the
              completed unit with you for approval.
            </p>
            <p className="mt-4 text-[15px] leading-[1.8] text-muted-foreground">
              Because units are made to order, cancellations are only possible before production
              starts. If a manufacturing defect is confirmed, Royal Bath Tub handles it through
              repair.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Manufacturer FAQs */}
      <section className="border-t border-border py-20 lg:py-28">
        <div className="shell">
          <p className="eyebrow">07 · Frequently asked questions</p>
          <h2 className="mt-4 max-w-[22ch] text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.96]">
            Manufacturing &amp; ordering answers.
          </h2>

          <Accordion type="single" collapsible className="mt-10 max-w-[860px]">
            {MANUFACTURER_FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`mfg-q-${i}`} className="border-b border-border">
                <AccordionTrigger className="py-5 text-left text-[15.5px] tracking-[-0.01em] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[14px] leading-[1.8] text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 9. Final conversion band */}
      <section className="relative overflow-hidden bg-foreground text-background">
        <div className="grain-overlay" />
        <div className="shell relative grid items-center gap-10 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/60">
              Royal Bath Tub · Lahore
            </p>
            <h2 className="mt-4 max-w-[18ch] text-[clamp(2rem,4vw,3.4rem)] leading-[0.96]">
              Ready to choose your mould?
            </h2>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.75] text-background/75">
              Browse all 32 fixed-mould designs or message our Lahore factory directly on WhatsApp (
              {WHATSAPP_NUMBER}) with your bathroom measurements and delivery city.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/designs" className="btn btn-signal">
                Explore all 32 designs
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    buttonLocation: "manufacturer_footer_cta",
                    pageType: "manufacturer",
                    enquiryContext: "manufacturer_inquiry",
                  })
                }
                className="btn btn-invert"
              >
                WhatsApp {WHATSAPP_NUMBER}
              </a>
              <Link to="/contact" className="btn btn-invert">
                Factory contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden bg-background/10">
              <Image
                src={HERO_IMAGE}
                alt="Royal Bath Tub acrylic Jacuzzi bathtub"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
