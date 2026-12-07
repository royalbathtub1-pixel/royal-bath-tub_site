import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageIntro from "@/components/site/PageIntro";
import JsonLd from "@/components/site/JsonLd";
import { pageMeta, localBusinessLd } from "@/lib/seo";
import { BUSINESS, TELEPHONE_HREF, TELEPHONE_NUMBER, WHATSAPP_NUMBER, waLink } from "@/lib/business";
import { trackWhatsAppClick } from "@/lib/analytics";

export const Route = createFileRoute("/_site/contact")({
  head: () =>
    pageMeta({
      title: "Contact Royal Bath Tub | Lahore Factory & WhatsApp",
      description: `Contact Royal Bath Tub on Bedian Road, Dera Chahal, Lahore. WhatsApp or call ${WHATSAPP_NUMBER}, or get Google Maps directions to our manufacturing factory.`,
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const details = [
    { k: "WhatsApp", v: WHATSAPP_NUMBER, href: waLink(), external: true },
    { k: "Telephone", v: TELEPHONE_NUMBER, href: TELEPHONE_HREF, external: false },
    { k: "Factory", v: `${BUSINESS.factoryAddress} (${BUSINESS.postalCode})` },
    { k: "Directions", v: "Open in Google Maps", href: BUSINESS.googleMapsUrl, external: true },
    { k: "Hours", v: BUSINESS.hours },
    { k: "Showroom", v: "No showroom or display centre; factory visits by appointment" },
  ];

  const message = `Hello Royal Bath Tub,\n\nName: ${form.name || "(not given)"}\nPhone: ${form.phone || "(not given)"}\n\n${form.message || "I would like a consultation and delivery quote."}`;
  const waHref = waLink(message);

  return (
    <>
      <JsonLd data={localBusinessLd()} />
      <PageIntro
        eyebrow="Contact"
        title="Message our Lahore factory on WhatsApp."
        body="Share your bathroom dimensions, preferred mould, and delivery city. Our team will confirm availability, pricing, and delivery charges for your address."
      />

      <div className="shell grid gap-14 pb-24 lg:grid-cols-12 lg:gap-12 lg:pb-32">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            trackWhatsAppClick({
              buttonLocation: "contact_form",
              pageType: "contact",
              enquiryContext: "contact_inquiry",
            });
            window.open(waHref, "_blank", "noopener,noreferrer");
          }}
          className="lg:col-span-7"
        >
          <div className="grid gap-8 sm:grid-cols-2">
            <label className="block">
              <span className="meta">Your name</span>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="field mt-2"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="meta">Phone</span>
              <input
                required
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="field mt-2"
                placeholder="03xx xxxxxxx"
                inputMode="tel"
              />
            </label>
          </div>
          <label className="mt-8 block">
            <span className="meta">Your bathroom &amp; delivery city</span>
            <textarea
              required
              rows={6}
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className="field mt-2 resize-none"
              placeholder="Dimensions, preferred mould, finish, accessories, and delivery city/address…"
            />
          </label>
          <button type="submit" className="btn btn-signal mt-8">
            Send on WhatsApp
          </button>
          <p className="mt-4 text-[12px] text-muted-foreground">
            Opens WhatsApp ({WHATSAPP_NUMBER}) with your message ready to send.
          </p>
        </form>

        <aside className="lg:col-span-5">
          <div className="border-t border-border">
            {details.map((d) => (
              <div
                key={d.k}
                className="flex items-baseline justify-between gap-6 border-b border-border py-5"
              >
                <span className="meta">{d.k}</span>
                {d.href ? (
                  <a
                    href={d.href}
                    target={d.external ? "_blank" : undefined}
                    rel={d.external ? "noopener noreferrer" : undefined}
                    className="text-right text-[14px] underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {d.v}
                  </a>
                ) : (
                  <span className="text-right text-[14px] text-muted-foreground">{d.v}</span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 border border-border bg-secondary/40 p-6">
            <p className="meta">Factory direct · No showroom</p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              Royal Bath Tub manufactures at Bedian Road, Dera Chahal, Lahore. There is no
              separate showroom or display centre; factory visits are by appointment only.
              Delivery takes {BUSINESS.deliveryDays} nationwide across Pakistan, with freight
              quoted separately by address. Installation is not provided.
            </p>
          </div>
        </aside>
      </div>

      <section aria-labelledby="factory-map-heading" className="shell pb-24 lg:pb-32">
        <div className="border-t border-border pt-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="meta">Factory location</p>
              <h2
                id="factory-map-heading"
                className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.05] tracking-[-0.02em]"
              >
                Lahore manufacturing factory.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                {BUSINESS.legalName} — {BUSINESS.factoryAddress}, {BUSINESS.postalCode}.
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                Nationwide delivery across Pakistan in {BUSINESS.deliveryDays}. Factory visits are
                by appointment.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink"
                >
                  Get directions on Google Maps
                </a>
                <a href={TELEPHONE_HREF} className="btn btn-outline">
                  Call {TELEPHONE_NUMBER}
                </a>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="overflow-hidden border border-border bg-secondary/30">
                <iframe
                  title="Royal Bath Tub manufacturing factory location on Bedian Road, Dera Chahal, Lahore"
                  src={BUSINESS.googleMapsEmbedUrl}
                  className="h-[320px] w-full sm:h-[400px] lg:h-[450px]"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
