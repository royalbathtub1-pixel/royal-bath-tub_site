import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound, redirect, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Clock, ShieldCheck, Truck, Layers, Copy, Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import DesignCard from "@/components/site/DesignCard";
import Reveal from "@/components/site/Reveal";
import Parallax from "@/components/site/Parallax";
import { DESIGNS, collectionPath, getDesign } from "@/lib/designs";
import {
  addonsFor,
  finishesFor,
  calculateConfigPrice,
  EXTRA_JET_PRICE,
  GLOSSY_BLACK_NOTICE,
  MAX_TOTAL_JETS,
} from "@/lib/pricing";
import { pkr } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { useProductImages } from "@/lib/product-images-context";
import { resolveProductImage } from "@/lib/product-images";
import { pageMeta, productLd, breadcrumbLd } from "@/lib/seo";
import { BUSINESS } from "@/lib/business";
import { buildProductWhatsAppUrl, formatProductOrderText } from "@/lib/whatsapp";
import {
  trackAddToEnquiryBag,
  trackProductConfigurationChange,
  trackViewItem,
  trackWhatsAppClick,
} from "@/lib/analytics";
import JsonLd from "@/components/site/JsonLd";

const TRUST = [
  { Icon: Clock, k: BUSINESS.deliveryDays, v: "Total delivery time" },
  { Icon: ShieldCheck, k: "2-year warranty", v: "Excluding the motor" },
  { Icon: Truck, k: "Freight separate", v: "Quoted by delivery address" },
  { Icon: Layers, k: BUSINESS.sheetThickness, v: "Sanitary acrylic sheet" },
];

export const Route = createFileRoute("/_site/designs/$slug")({
  beforeLoad: ({ params }) => {
    if (params.slug?.toLowerCase() === "italian") {
      throw redirect({ to: "/collections/rectangular-jacuzzi", statusCode: 301 });
    }
  },
  loader: ({ params }) => {
    const design = getDesign(params.slug);
    if (!design) {
      throw notFound();
    }
    return { design };
  },
  head: ({ params }) => {
    const design = getDesign(params.slug);
    if (!design) {
      return pageMeta({
        title: "Design not found",
        description: "The requested bathtub or Jacuzzi model could not be found.",
        noindex: true,
      });
    }
    const typeLabel = design.name.toLowerCase().includes("corner") ? "Jacuzzi" : design.collectionName;
    const metaDescription = design.isJacuzzi
      ? `${design.name} ${typeLabel} (${design.dims}) at ${pkr(design.price)} with ${design.baseJets} base jets${design.pillows > 0 ? ` and ${design.pillows} pillow${design.pillows > 1 ? "s" : ""}` : ""}. Factory-direct in Lahore.`
      : `${design.name} freestanding soaking bathtub (${design.dims}) at ${pkr(design.price)}. Cast in ${BUSINESS.sheetThickness} acrylic on a stainless steel frame in Lahore.`;
    return pageMeta({
      title: `${design.name} — ${design.collectionName}`,
      description: metaDescription,
      path: `/designs/${params.slug}`,
      image: design.image,
    });
  },
  component: DesignPage,
});

function DesignPage() {
  const { design } = Route.useLoaderData();
  const [finish, setFinish] = useState("white");
  const [qty, setQty] = useState(1);
  const [addons, setAddons] = useState([]);
  const [extraJets, setExtraJets] = useState(0);
  const [copied, setCopied] = useState(false);
  const { add, count } = useCart();
  const navigate = useNavigate();
  const img = resolveProductImage(useProductImages(), design.slug);

  // Reset configuration when navigating between models & track view_item.
  useEffect(() => {
    setFinish("white");
    setQty(1);
    setAddons([]);
    setExtraJets(0);
    setCopied(false);
    trackViewItem(design);
  }, [design]);

  const availableAddons = addonsFor(design);
  const availableFinishes = finishesFor(design);
  const calc = calculateConfigPrice(design, { finish, addons, extraJets });
  const confirmedTotal = calc.confirmedUnitTotal * qty;
  const minEstimatedTotal = calc.minEstimatedUnitTotal * qty;

  const related = DESIGNS.filter(
    (d) => d.collection === design.collection && d.slug !== design.slug
  ).slice(0, 3);

  function toggleAddon(id) {
    const addon = availableAddons.find((a) => a.id === id);
    setAddons((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (addon) {
        const added = next.includes(id);
        trackProductConfigurationChange({
          design,
          optionName: addon.id,
          optionValue: added ? "selected" : "removed",
          priceDelta: added ? addon.price : -addon.price,
        });
      }
      return next;
    });
  }

  function handleAddToBag() {
    add({
      slug: design.slug,
      finish: design.isJacuzzi ? finish : null,
      addons: design.isJacuzzi ? addons : [],
      extraJets: design.isJacuzzi ? extraJets : 0,
      qty,
    });
    trackAddToEnquiryBag({ design, calc, qty });
    toast.success(`${design.name} added to your enquiry bag`, {
      action: {
        label: "Open Bag",
        onClick: () => navigate({ to: "/bag" }),
      },
    });
  }

  const waHref = buildProductWhatsAppUrl(design, { finish, addons, extraJets }, qty);
  const plainOrderText = formatProductOrderText(design, { finish, addons, extraJets }, qty);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(plainOrderText);
      setCopied(true);
      toast.success("WhatsApp order message copied");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy automatically.");
    }
  }

  const chips = [
    design.dims,
    design.isJacuzzi ? `${design.baseJets} base jets` : "Soaking-only bathtub",
    design.isJacuzzi
      ? design.pillows > 0
        ? `${design.pillows} included pillow${design.pillows > 1 ? "s" : ""}`
        : "No pillows"
      : "No jets / no pillows",
  ];

  return (
    <>
      <JsonLd data={productLd(design)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Designs", path: "/designs" },
          { name: design.collectionName, path: collectionPath(design.collection) },
          { name: design.name, path: `/designs/${design.slug}` },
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
          <Link to="/designs" className="transition-colors hover:text-foreground">
            Designs
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={collectionPath(design.collection)}
            className="transition-colors hover:text-foreground"
          >
            {design.collectionName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{design.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 pb-20 lg:grid-cols-12 lg:gap-12 lg:pb-28">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-secondary">
              <Parallax distance={40}>
                <Image
                  src={img.src}
                  alt={img.alt || design.name}
                  className="aspect-[4/5] w-full scale-[1.15] object-cover"
                />
              </Parallax>
              {design.isJacuzzi && calc.finish && (
                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] backdrop-blur-md">
                  {calc.finish.label}
                </span>
              )}
              {!img.verified && (
                <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-background/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-md">
                  Photography pending
                </span>
              )}
            </div>

            <div className="mt-12">
              <p className="meta">Overview</p>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.8] text-muted-foreground">
                {design.description}
              </p>
            </div>

            <div className="mt-12">
              <p className="meta">Specifications</p>
              <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {design.specs.map((spec) => (
                  <div
                    key={spec.k}
                    className="flex items-baseline justify-between gap-4 border-t border-border pt-3"
                  >
                    <span className="meta">{spec.k}</span>
                    <span className="text-right text-[13px]">{spec.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <p className="meta">Included</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {design.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[13.5px]">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">{design.collectionName}</p>
              <h1 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.92]">{design.name}</h1>

              <div className="mt-5 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-end gap-4">
                <span className="font-display text-[32px] leading-none tracking-[-0.03em]">
                  {pkr(design.price)}
                </span>
                <span className="pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Base price
                </span>
              </div>

              {availableFinishes.length > 0 && (
                <div className="mt-8">
                  <p className="meta">Finish customization</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {availableFinishes.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={finish === option.id}
                        onClick={() => {
                          setFinish(option.id);
                          trackProductConfigurationChange({
                            design,
                            optionName: "finish",
                            optionValue: option.label,
                            priceDelta: option.minSurcharge || 0,
                          });
                        }}
                        className={cn(
                          "flex min-h-[44px] items-center gap-2.5 rounded-full border px-4 py-2 text-[12px] transition-colors",
                          finish === option.id
                            ? "border-foreground bg-foreground text-background"
                            : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                        )}
                      >
                        <span
                          className={cn(
                            "h-3.5 w-3.5 rounded-full border",
                            option.dot,
                            finish === option.id ? "border-background/40" : "border-border"
                          )}
                        />
                        <span>{option.label}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-[12px] text-muted-foreground">
                    {calc.hasUnconfirmedFinish
                      ? GLOSSY_BLACK_NOTICE
                      : "Glossy White is included in the base price."}
                  </p>
                </div>
              )}

              {design.isJacuzzi && (
                <div className="mt-8">
                  <div className="flex items-baseline justify-between">
                    <p className="meta">Additional jets</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {design.baseJets + extraJets} / {MAX_TOTAL_JETS} total jets
                    </p>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((count) => (
                      <button
                        key={count}
                        type="button"
                        aria-pressed={extraJets === count}
                        onClick={() => {
                          setExtraJets(count);
                          trackProductConfigurationChange({
                            design,
                            optionName: "extra_jets",
                            optionValue: count,
                            priceDelta: count * EXTRA_JET_PRICE,
                          });
                        }}
                        className={cn(
                          "min-h-[44px] rounded-full border px-3 py-2 text-[11px] transition-colors",
                          extraJets === count
                            ? "border-foreground bg-foreground text-background"
                            : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                        )}
                      >
                        {count === 0
                          ? "0 extra"
                          : `+${count} jet${count > 1 ? "s" : ""} (+${pkr(count * EXTRA_JET_PRICE)})`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {availableAddons.length > 0 && (
                <div className="mt-8">
                  <p className="meta">Optional accessories</p>
                  <div className="mt-3 divide-y divide-border border-y border-border">
                    {availableAddons.map((a) => {
                      const on = addons.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleAddon(a.id)}
                          className="flex w-full items-center justify-between gap-4 py-3.5 text-left"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={cn(
                                "flex h-4 w-4 items-center justify-center rounded-[3px] border transition-colors",
                                on ? "border-foreground bg-foreground text-background" : "border-border"
                              )}
                            >
                              {on && (
                                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
                                  <path
                                    d="M2 6.5L5 9L10 3"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              )}
                            </span>
                            <span className="text-[13px]">{a.name}</span>
                          </span>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            +{pkr(a.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!design.isJacuzzi && (
                <div className="mt-8 border-y border-border py-4">
                  <p className="text-[13px] text-muted-foreground">
                    Soaking-only model: no Jacuzzi jets, pillows, air-bubble system, or colour
                    customization add-ons apply.
                  </p>
                </div>
              )}

              {(calc.addonsTotal > 0 || calc.extraJetsTotal > 0 || calc.hasUnconfirmedFinish) && (
                <div className="mt-6 space-y-2 border-t border-border pt-5 text-[13px]">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Base price</span>
                    <span>{pkr(calc.basePrice)}</span>
                  </div>
                  {calc.extraJetsTotal > 0 && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>Additional jets ({calc.extraJetsCount})</span>
                      <span>+{pkr(calc.extraJetsTotal)}</span>
                    </div>
                  )}
                  {calc.addonsTotal > 0 && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>Accessories</span>
                      <span>+{pkr(calc.addonsTotal)}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-border pt-2 text-[14px] font-medium">
                    <span>{calc.hasUnconfirmedFinish ? "Base & accessories" : "Per unit"}</span>
                    <span>{pkr(calc.confirmedUnitTotal)}</span>
                  </div>
                  {calc.hasUnconfirmedFinish && (
                    <div className="flex justify-between text-[13px] text-foreground">
                      <span>Min. starting estimate (incl. PKR 20,000+ Black)</span>
                      <span className="font-medium">{pkr(calc.minEstimatedUnitTotal)}+</span>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 rounded-full border border-border p-1">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-lg transition-colors hover:bg-secondary"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-mono text-[13px]">{qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty((q) => Math.min(5, q + 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-lg transition-colors hover:bg-secondary"
                    >
                      +
                    </button>
                  </div>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick({
                        buttonLocation: "product_detail_primary",
                        pageType: "product_detail",
                        itemCount: qty,
                        enquiryContext: design.slug,
                      })
                    }
                    className="btn flex-1 bg-[#25D366] text-center text-white hover:bg-[#1ebe5d]"
                  >
                    Order on WhatsApp · {pkr(calc.hasUnconfirmedFinish ? minEstimatedTotal : confirmedTotal)}
                    {calc.hasUnconfirmedFinish ? "+" : ""}
                  </a>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleAddToBag}
                    className="btn btn-outline flex-1"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy WhatsApp order message"
                    className="btn btn-ghost flex items-center gap-2 px-4"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span className="text-[11px] uppercase tracking-[0.14em]">
                      {copied ? "Copied" : "Copy"}
                    </span>
                  </button>
                </div>

                {count > 0 && (
                  <Link
                    to="/bag"
                    className="flex w-full items-center justify-between rounded-full border border-border bg-secondary/40 px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground"
                  >
                    <span>Enquiry bag ({count} {count === 1 ? "item" : "items"})</span>
                    <span>Open Bag →</span>
                  </Link>
                )}
              </div>

              <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
                {BUSINESS.deliveryDays} total delivery time across Pakistan. Packaging and delivery
                charges are quoted separately based on the destination and order requirements.
                Installation is not provided.
              </p>

              <div className="mt-9 grid grid-cols-2 gap-px border-t border-border bg-border">
                {TRUST.map((t) => {
                  const Icon = t.Icon;
                  return (
                    <div key={t.k} className="bg-background p-4">
                      <Icon className="h-4 w-4 text-signal" aria-hidden="true" />
                      <p className="mt-3 text-[13px]">{t.k}</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        {t.v}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="text-[12px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Ask a question
                </Link>
                <span className="text-muted-foreground/40">·</span>
                <Link
                  to="/guides/jacuzzi-prices-pakistan"
                  className="text-[12px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Prices &amp; ordering
                </Link>
                <span className="text-muted-foreground/40">·</span>
                <Link
                  to="/guides/delivery-and-ordering-guide"
                  className="text-[12px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Delivery &amp; ordering guide
                </Link>
                <span className="text-muted-foreground/40">·</span>
                <Link
                  to="/cancellation-and-returns"
                  className="text-[12px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Cancellation &amp; packaging
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="shell border-t border-border py-20">
          <Reveal className="flex items-end justify-between gap-6">
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] leading-[0.95]">
              More in {design.collectionName}.
            </h2>
            <Link
              to={collectionPath(design.collection)}
              className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              View all
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-3">
            {related.map((item, i) => (
              <DesignCard key={item.slug} design={item} index={i} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
