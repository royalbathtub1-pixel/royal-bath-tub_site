import { createFileRoute, Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import { pageMeta } from "@/lib/seo";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";
import { pkr } from "@/lib/format";

export const Route = createFileRoute("/_site/cancellation-and-returns")({
  head: () =>
    pageMeta({
      title: "Cancellation, Delivery & Packaging Policy",
      description:
        "Made-to-order manufacturing, pre-manufacturing cancellation, defect repair, wooden-crate packaging (PKR 6,000 outside Lahore), and 20 working days delivery policy.",
      path: "/cancellation-and-returns",
    }),
  component: CancellationAndReturnsPage,
});

const SECTIONS = [
  {
    h: "Made-to-order manufacturing",
    p: "All bathtubs and Jacuzzis are made to order in our Lahore factory. Royal Bath Tub does not maintain ready stock.",
  },
  {
    h: "Cancellation before manufacturing",
    p: "A customer may request cancellation only before manufacturing begins. Once manufacturing has started, the order cannot be cancelled or returned.",
  },
  {
    h: "Manufacturing defects & repair",
    p: "If a manufacturing defect is identified, Royal Bath Tub will repair the product. This repair remedy does not constitute a return, refund, or replacement policy.",
  },
  {
    h: "Pre-dispatch confirmation",
    p: "Before dispatch, Royal Bath Tub confirms the completed order with the customer and obtains customer satisfaction and approval.",
  },
  {
    h: "Delivery & wooden-crate packaging",
    p: `Total delivery time is ${BUSINESS.deliveryDays} across Pakistan. Delivery charges are separate from the product price, vary according to your delivery address, and are confirmed on WhatsApp (${WHATSAPP_NUMBER}). Shipments outside Lahore require wooden-crate packaging at an additional ${pkr(BUSINESS.woodenCrateFee)} packaging charge (separate from delivery freight).`,
  },
  {
    h: "Installation & warranty",
    p: `${BUSINESS.installationPolicy} Every unit carries a ${BUSINESS.warranty}.`,
  },
];

function CancellationAndReturnsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Policy"
        title="Cancellation, delivery & packaging."
        body="Clear terms for made-to-order manufacturing, pre-manufacturing cancellation, defect repair, and wooden-crate packaging."
      />
      <div className="shell max-w-[760px] pb-24 lg:pb-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Last updated · December 2026
        </p>
        <div className="mt-10 space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.h}>
              <h2 className="text-[18px] tracking-[-0.02em]">{s.h}</h2>
              <p className="mt-3 text-[14.5px] leading-[1.8] text-muted-foreground">{s.p}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-border pt-6 text-[14px] text-muted-foreground">
          Questions about an order?{" "}
          <Link to="/contact" className="underline underline-offset-4 hover:text-foreground">
            Contact the factory
          </Link>
          .
        </p>
      </div>
    </>
  );
}
