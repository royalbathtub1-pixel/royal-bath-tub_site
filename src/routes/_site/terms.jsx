import { createFileRoute, Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import { pageMeta } from "@/lib/seo";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";

export const Route = createFileRoute("/_site/terms")({
  head: () =>
    pageMeta({
      title: "Terms of service",
      description:
        "Terms for ordering from Royal Bath Tub: WhatsApp confirmation, 20 working days total delivery time, separate freight, no installation service, and 2-year warranty excluding motor.",
      path: "/terms",
    }),
  component: TermsPage,
});

const SECTIONS = [
  {
    h: "Enquiries & orders",
    p: `Orders are placed and confirmed directly through our official WhatsApp (${WHATSAPP_NUMBER}). The website enquiry bag prepares a consolidated product list for WhatsApp; adding items to the bag does not reserve a production slot or constitute a binding online checkout.`,
  },
  {
    h: "Manufacturing",
    p: `Royal Bath Tub manufactures in its facility on Bedian Road, Dera Chahal, Lahore. There is no separate showroom or display centre. We offer 32 active moulds across Freestanding Bathtubs (4), Corner Jacuzzis (16), and Rectangular Jacuzzis (12), built from ${BUSINESS.sheetThickness} acrylic sheet.`,
  },
  {
    h: "Pricing & payment",
    p: "All listed model prices are in Pakistani rupees (PKR). Optional Glossy Black finish — additional PKR 20,000+; final surcharge confirmed on WhatsApp. Confirmed orders follow a 50% advance / 50% balance policy, with payment instructions provided directly by our team on WhatsApp.",
  },
  {
    h: "Delivery & wooden-crate packaging",
    p: `Total delivery time is ${BUSINESS.deliveryDays}. Delivery is available nationwide across Pakistan. Delivery charges are separate from product prices and depend on your delivery address, quoted on WhatsApp. Shipments outside Lahore require wooden-crate packaging at an additional PKR 6,000 packaging charge (separate from delivery freight).`,
  },
  {
    h: "Cancellation, returns & defect repair",
    p: "All bathtubs and Jacuzzis are made to order; Royal Bath Tub does not maintain ready stock. A customer may request cancellation only before manufacturing begins. Once manufacturing has started, the order cannot be cancelled or returned. If a manufacturing defect is identified, Royal Bath Tub will repair the product. Before dispatch, Royal Bath Tub confirms the completed order with the customer and obtains customer satisfaction and approval.",
  },
  {
    h: "Installation",
    p: "Royal Bath Tub does not provide installation services anywhere, including Lahore. Site preparation, plumbing, and installation are arranged by the customer.",
  },
  {
    h: "Warranty",
    p: `Products carry a ${BUSINESS.warranty}.`,
  },
  {
    h: "Governing law",
    p: "These terms are governed by the laws of Pakistan.",
  },
];

function TermsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Terms of service."
        body="Key commercial terms for ordering, delivery, and warranty with Royal Bath Tub."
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
          Have a question about these terms?{" "}
          <Link to="/contact" className="underline underline-offset-4 hover:text-foreground">
            Contact the factory
          </Link>
          .
        </p>
      </div>
    </>
  );
}
