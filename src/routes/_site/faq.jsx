import { createFileRoute, Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import JsonLd from "@/components/site/JsonLd";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pageMeta, faqPageLd } from "@/lib/seo";
import { BUSINESS, WHATSAPP_NUMBER } from "@/lib/business";

export const Route = createFileRoute("/_site/faq")({
  head: () =>
    pageMeta({
      title: "Questions & answers",
      description:
        "How to order on WhatsApp, delivery timeline, freight charges, warranty, sizes, finishes, and installation policy for Royal Bath Tub.",
      path: "/faq",
    }),
  component: FaqPage,
});

const FAQS = [
  {
    q: "How do I place an order?",
    a: `Configure any model on its product page or in the studio, then click "Order on WhatsApp" to message us directly on ${WHATSAPP_NUMBER}. To enquire about multiple models at once, add them to your enquiry bag and send the consolidated list on WhatsApp. No online card payment or web checkout is used.`,
  },
  {
    q: "How do payment and confirmation work?",
    a: "All orders, payment instructions, and production scheduling are confirmed directly by our team in the WhatsApp conversation. A 50% advance / 50% balance arrangement applies once your order is confirmed on WhatsApp.",
  },
  {
    q: "How long does delivery take?",
    a: `Total delivery time is ${BUSINESS.deliveryDays}.`,
  },
  {
    q: "How much are delivery charges and wooden-crate packaging?",
    a: "Delivery is available nationwide across Pakistan. Delivery charges are separate from the product price and depend on your delivery address. Shipments outside Lahore require wooden-crate packaging at an additional PKR 6,000 packaging charge (separate from delivery freight). Share your city and address on WhatsApp for the applicable quote.",
  },
  {
    q: "What is your cancellation and defect policy?",
    a: "All bathtubs and Jacuzzis are made to order; Royal Bath Tub does not maintain ready stock. You may request cancellation only before manufacturing begins. Once manufacturing has started, orders cannot be cancelled or returned. If a manufacturing defect is identified, Royal Bath Tub will repair the product. Before dispatch, we confirm the completed order with you for satisfaction and approval.",
  },
  {
    q: "Do you provide installation?",
    a: "No. Royal Bath Tub does not provide installation services anywhere, including Lahore. Your local plumber or contractor handles site installation.",
  },
  {
    q: "What is covered by the warranty?",
    a: `Every unit is covered by a ${BUSINESS.warranty}.`,
  },
  {
    q: "What sheet thickness is used?",
    a: `Our tubs are manufactured from ${BUSINESS.sheetThickness} sanitary acrylic sheet supported by a stainless steel frame.`,
  },
  {
    q: "What comes standard on Jacuzzi models?",
    a: "Every Jacuzzi-capable model (including Luna, all 16 Corner Jacuzzis, and all 12 Rectangular Jacuzzis) includes 4 standard base jets, a 1 HP motor, on/off switch, speed control, waterfall, hand shower, stainless steel frame, and hot & cold mixer controls, plus model-specific included pillows where applicable.",
  },
  {
    q: "Can I add extra jets or accessories?",
    a: "On Jacuzzi-capable models, you can add up to 2 additional jets (Rs. 6,000 each, maximum 6 jets total), a Jacuzzi light (Rs. 7,000), and an air-bubble system (Rs. 50,000). The three soaking-only freestanding tubs (Victoria, Pearl, and Swan) do not support jets, pillows, or Jacuzzi accessories.",
  },
  {
    q: "What finishes are available?",
    a: "For Jacuzzi-capable models, Glossy White is included in the base price and Glossy Black finish — additional PKR 20,000+; final surcharge confirmed on WhatsApp.",
  },
  {
    q: "Do you have a showroom?",
    a: `No. We are a factory-direct manufacturer on Bedian Road, Dera Chahal, Lahore, with no showroom or display centre. Factory visits are by appointment via WhatsApp (${WHATSAPP_NUMBER}).`,
  },
];

function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageLd(FAQS)} />
      <PageIntro
        eyebrow="Help"
        title="Questions, answered."
        body={`Ordering on WhatsApp, 20 working days total delivery time, freight, warranty, and specifications for Royal Bath Tub. Message us on ${WHATSAPP_NUMBER} if you need help.`}
      />

      <div className="shell pb-24 lg:pb-32">
        <Accordion type="single" collapsible className="max-w-[840px]">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`q-${i}`}
              className="border-b border-border"
            >
              <AccordionTrigger className="py-6 text-left text-[16px] tracking-[-0.01em] hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-[14px] leading-[1.8] text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-14 border-t border-border pt-10">
          <p className="text-[14px] text-muted-foreground">
            Still have a question?{" "}
            <Link to="/contact" className="underline underline-offset-4 hover:text-foreground">
              Contact the factory
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
