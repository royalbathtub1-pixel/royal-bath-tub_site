import { createFileRoute, Link } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import { pageMeta } from "@/lib/seo";
import { WHATSAPP_NUMBER } from "@/lib/business";

export const Route = createFileRoute("/_site/privacy")({
  head: () =>
    pageMeta({
      title: "Privacy policy",
      description:
        "How the Royal Bath Tub website handles local enquiry-bag storage and WhatsApp enquiries.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    h: "Website enquiry bag (localStorage)",
    p: "When you add bathtubs or Jacuzzis to your enquiry bag, your selected models, quantities, finishes, and accessories are stored locally in your browser's localStorage so your selection persists while you browse. We do not collect your name, email, delivery address, or payment receipts on the website.",
  },
  {
    h: "WhatsApp enquiries & contact form",
    p: `When you click "Order on WhatsApp", "Send Order on WhatsApp", or submit the contact form, the website formats a text message and opens WhatsApp to our official number (${WHATSAPP_NUMBER}). Any personal details, delivery address, or payment confirmation you share are exchanged directly within WhatsApp.`,
  },
  {
    h: "Embedded maps",
    p: "Our Contact page includes an embedded Google Map for our Bedian Road, Lahore factory location. Interacting with or loading that map is subject to Google's privacy policy.",
  },
  {
    h: "No online payment or receipt storage",
    p: "This website does not process online payments, store bank transfer receipts, or maintain user accounts.",
  },
  {
    h: "Questions & data requests",
    p: `If you have questions about information you have shared with us on WhatsApp, message us on ${WHATSAPP_NUMBER} or use the Contact page.`,
  },
];

function PrivacyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Legal"
        title="Privacy policy."
        body="How this website uses local browser storage for your enquiry bag and hands off orders to WhatsApp."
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
          Questions?{" "}
          <Link to="/contact" className="underline underline-offset-4 hover:text-foreground">
            Contact Royal Bath Tub
          </Link>
          .
        </p>
      </div>
    </>
  );
}
