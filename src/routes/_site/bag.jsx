import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Copy, Check } from "lucide-react";
import PageIntro from "@/components/site/PageIntro";
import BagLine from "@/components/bag/BagLine";
import { useCart } from "@/lib/cart";
import { pkr } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { buildBagWhatsAppUrl, formatBagOrderText } from "@/lib/whatsapp";
import {
  trackRemoveFromEnquiryBag,
  trackViewEnquiryBag,
  trackWhatsAppClick,
} from "@/lib/analytics";

export const Route = createFileRoute("/_site/bag")({
  head: () =>
    pageMeta({
      title: "Enquiry bag",
      description:
        "Review your selected Royal Bath Tub models and configurations and send your consolidated enquiry on WhatsApp.",
      path: "/bag",
      noindex: true,
    }),
  component: BagPage,
});

function BagPage() {
  const {
    items,
    confirmedSubtotal,
    minEstimatedSubtotal,
    hasUnconfirmedFinish,
    setQty,
    remove,
    clear,
  } = useCart();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (items.length > 0) {
      trackViewEnquiryBag({ items, confirmedSubtotal });
    }
  }, [items, confirmedSubtotal]);

  if (items.length === 0) {
    return (
      <>
        <PageIntro
          eyebrow="Enquiry bag"
          title="Nothing in your enquiry bag yet."
          body="Configure a model on any design page or in the studio, then add it here to send a consolidated WhatsApp enquiry."
        />
        <div className="shell pb-28">
          <Link to="/designs" className="btn btn-signal">
            Browse designs
          </Link>
        </div>
      </>
    );
  }

  const waHref = buildBagWhatsAppUrl(items);
  const plainText = formatBagOrderText(items);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      toast.success("Enquiry message copied");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy automatically — please copy from the summary below.");
    }
  }

  return (
    <>
      <PageIntro
        eyebrow="Enquiry bag"
        title="Review & send on WhatsApp."
        body="All orders and delivery quotes are confirmed directly with our Lahore team on WhatsApp. No online payment or card checkout is taken on this website."
      />

      <div className="shell grid gap-14 pb-24 lg:grid-cols-12 lg:gap-12 lg:pb-32">
        <div className="lg:col-span-7">
          <div className="border-t border-border">
            {items.map((line) => (
              <BagLine
                key={line.key}
                line={line}
                onQty={setQty}
                onRemove={(lineKey) => {
                  trackRemoveFromEnquiryBag({
                    design: line.design,
                    calc: line.calc,
                    qty: line.qty,
                  });
                  remove(lineKey);
                }}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/designs"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Add another model
            </Link>
            <button
              type="button"
              onClick={clear}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Clear bag
            </button>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 border border-border p-6">
            <p className="meta">Enquiry summary</p>
            <div className="mt-5 space-y-3">
              {items.map((line) => (
                <div key={line.key} className="flex justify-between gap-4 text-[13px]">
                  <span className="text-muted-foreground">
                    {line.design.name} × {line.qty}
                    {line.calc.hasUnconfirmedFinish ? " (Glossy Black)" : ""}
                  </span>
                  <span>{pkr(line.lineConfirmedTotal)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2.5 border-t border-border pt-5">
              <div className="flex justify-between text-[14px] font-medium">
                <span>{hasUnconfirmedFinish ? "Base & accessories" : "Total"}</span>
                <span>{pkr(confirmedSubtotal)}</span>
              </div>
              {hasUnconfirmedFinish && (
                <>
                  <div className="flex justify-between text-[14px] font-medium text-foreground">
                    <span>Min. starting estimate</span>
                    <span>{pkr(minEstimatedSubtotal)}+</span>
                  </div>
                  <p className="text-[12px] leading-relaxed text-muted-foreground">
                    Glossy Black finish — additional PKR 20,000+; final surcharge confirmed on
                    WhatsApp.
                  </p>
                </>
              )}
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                Delivery charges are separate and depend on your delivery address.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    buttonLocation: "enquiry_bag_primary",
                    pageType: "enquiry_bag",
                    itemCount: items.reduce((n, i) => n + i.qty, 0),
                    enquiryContext: "consolidated_bag",
                  })
                }
                className="btn w-full bg-[#25D366] text-center text-white hover:bg-[#1ebe5d]"
              >
                Send Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="btn btn-outline flex w-full items-center justify-center gap-2"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied message" : "Copy message fallback"}</span>
              </button>
            </div>

            <div className="mt-6 space-y-2 border-t border-border pt-5 text-[12px] leading-relaxed text-muted-foreground">
              <p>Official WhatsApp: {WHATSAPP_NUMBER}</p>
              <p>{BUSINESS.deliveryPolicy}</p>
              <p>{BUSINESS.installationPolicy}</p>
              <p>
                All units are made to order. Cancellation may be requested only before
                manufacturing begins.{" "}
                <Link
                  to="/cancellation-and-returns"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Cancellation &amp; packaging policy
                </Link>
                .
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
