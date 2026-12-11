import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { DESIGNS } from "@/lib/designs";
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
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import {
  trackAddToEnquiryBag,
  trackProductConfigurationChange,
  trackWhatsAppClick,
} from "@/lib/analytics";

const SHORTLIST_SLUGS = ["milano-corner", "aurora", "elite", "victoria", "luna"];
const SHORTLIST = SHORTLIST_SLUGS.map((s) => DESIGNS.find((d) => d.slug === s)).filter(Boolean);

export default function Studio({ showHeader = true, pageType = "home" } = {}) {
  const [slug, setSlug] = useState(SHORTLIST[0].slug);
  const [finish, setFinish] = useState("white");
  const [extraJets, setExtraJets] = useState(0);
  const [addons, setAddons] = useState([]);
  const { add, count } = useCart();
  const navigate = useNavigate();

  const design = SHORTLIST.find((d) => d.slug === slug) || SHORTLIST[0];
  const img = resolveProductImage(useProductImages(), design.slug);
  const availableFinishes = finishesFor(design);
  const availableAddons = addonsFor(design);
  const calc = calculateConfigPrice(design, { finish, addons, extraJets });

  function selectModel(nextSlug) {
    setSlug(nextSlug);
    setFinish("white");
    setExtraJets(0);
    setAddons([]);
  }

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

  function handleAdd() {
    add({
      slug: design.slug,
      finish: design.isJacuzzi ? finish : null,
      addons: design.isJacuzzi ? addons : [],
      extraJets: design.isJacuzzi ? extraJets : 0,
      qty: 1,
    });
    trackAddToEnquiryBag({ design, calc, qty: 1 });
    toast.success(`${design.name} added to your enquiry bag`, {
      action: {
        label: "Open Bag",
        onClick: () => navigate({ to: "/bag" }),
      },
    });
  }

  const waHref = buildProductWhatsAppUrl(design, { finish, addons, extraJets }, 1);

  return (
    <section id="studio" className={cn("shell", showHeader ? "py-24 lg:py-36" : "pb-20 lg:pb-28")}>
      {showHeader && (
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">04 · The studio</p>
            <h2 className="mt-5 max-w-xl text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.92]">
              Configure it here.
            </h2>
          </div>
          <p className="max-w-[330px] text-[14px] leading-relaxed text-muted-foreground">
            Pick a mould and configure Jacuzzi options using the exact factory pricing and rules
            from our catalogue.
          </p>
        </Reveal>
      )}

      <div className={cn("grid gap-10 lg:grid-cols-12 lg:gap-8", showHeader && "mt-14")}>
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden bg-secondary">
            <AnimatePresence mode="wait">
              <motion.div
                key={design.slug}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={img.src}
                  alt={img.alt || design.name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] backdrop-blur-md">
              {design.isJacuzzi && calc.finish ? calc.finish.label : "Soaking-only"}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border-t border-border">
            {SHORTLIST.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={item.slug === design.slug}
                onClick={() => selectModel(item.slug)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 border-b border-border py-4 text-left transition-colors",
                  item.slug === design.slug
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-colors",
                      item.slug === design.slug ? "bg-signal" : "bg-border"
                    )}
                  />
                  <span className="text-[15px]">{item.name}</span>
                </span>
                <span className="font-mono text-[11px]">{pkr(item.price)}</span>
              </button>
            ))}
          </div>

          {availableFinishes.length > 0 && (
            <div className="mt-7">
              <p className="meta">Finish customization</p>
              <div className="mt-3 flex flex-wrap gap-2">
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
                      "min-h-[44px] rounded-full border px-4 text-[11px] uppercase tracking-[0.14em] transition-colors",
                      finish === option.id
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              {calc.hasUnconfirmedFinish && (
                <p className="mt-2 text-[12px] text-muted-foreground">
                  {GLOSSY_BLACK_NOTICE}
                </p>
              )}
            </div>
          )}

          {design.isJacuzzi && (
            <div className="mt-6">
              <div className="flex items-baseline justify-between">
                <p className="meta">Additional jets</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {design.baseJets + extraJets} / {MAX_TOTAL_JETS} jets
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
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
                      "min-h-[40px] rounded-full border px-3.5 text-[11px] transition-colors",
                      extraJets === count
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                    )}
                  >
                    {count === 0 ? "0 extra" : `+${count} (+${pkr(count * EXTRA_JET_PRICE)})`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {availableAddons.length > 0 && (
            <div className="mt-6">
              <p className="meta">Optional accessories</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {availableAddons.map((a) => {
                  const on = addons.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleAddon(a.id)}
                      className={cn(
                        "min-h-[40px] rounded-full border px-3.5 text-[11px] transition-colors",
                        on
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      )}
                    >
                      {a.name} (+{pkr(a.price)})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!design.isJacuzzi && (
            <p className="mt-6 text-[13px] text-muted-foreground">
              Soaking-only bathtub: no Jacuzzi jets, accessories, or colour customization apply.
            </p>
          )}

          <div className="mt-8 border-t border-border pt-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="meta">
                  {calc.hasUnconfirmedFinish ? "Min. starting estimate" : "Your configuration"}
                </p>
                <p className="mt-2 text-[13px] text-muted-foreground">
                  {design.dims}
                  {design.isJacuzzi
                    ? ` · ${design.baseJets + calc.extraJetsCount} jets`
                    : " · Soaking-only"}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-[26px] leading-none tracking-[-0.03em]">
                  {pkr(calc.hasUnconfirmedFinish ? calc.minEstimatedUnitTotal : calc.confirmedUnitTotal)}
                  {calc.hasUnconfirmedFinish ? "+" : ""}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    buttonLocation: pageType === "home" ? "homepage_studio" : "studio_page",
                    pageType,
                    itemCount: 1,
                    enquiryContext: design.slug,
                  })
                }
                className="btn flex-1 bg-[#25D366] text-center text-white hover:bg-[#1ebe5d]"
              >
                Order on WhatsApp
              </a>
              <button type="button" onClick={handleAdd} className="btn btn-outline flex-1">
                Add to Bag
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/designs/$slug"
                params={{ slug: design.slug }}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Full specifications →
              </Link>
              {count > 0 && (
                <Link
                  to="/bag"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground underline underline-offset-4"
                >
                  Open Bag ({count}) →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
