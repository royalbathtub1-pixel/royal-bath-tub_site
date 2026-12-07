import { Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import Magnetic from "@/components/site/Magnetic";
import { SPEC_SHEET } from "@/lib/designs";
import { waLink } from "@/lib/business";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function Consult() {
  return (
    <section id="consult" className="relative overflow-hidden bg-foreground text-background">
      <div className="grain-overlay" />
      <div className="shell relative grid gap-14 py-24 lg:grid-cols-12 lg:gap-10 lg:py-32">
        <Reveal className="lg:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/60">
            07 · Factory direct
          </p>
          <h2 className="mt-6 max-w-[18ch] text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.9]">
            Share your bathroom dimensions on WhatsApp.
          </h2>
          <p className="mt-7 max-w-[42ch] text-[15px] leading-[1.75] text-background/70">
            Tell us your bathroom space and delivery city, and our Lahore team will help you match
            a mould from our 32 active designs and quote delivery charges for your address.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href={waLink("Hello Royal Bath Tub, I would like help choosing a bathtub or Jacuzzi.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    buttonLocation: "homepage_consult",
                    pageType: "home",
                    enquiryContext: "consult_cta",
                  })
                }
                className="btn btn-signal"
              >
                Message on WhatsApp
              </a>
            </Magnetic>
            <Magnetic strength={0.15}>
              <Link to="/contact" className="btn btn-invert">
                Contact details
              </Link>
            </Magnetic>
          </div>

          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-background/55">
            Factory visits by appointment · Bedian Road, Lahore
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="border-t border-background/15">
            {SPEC_SHEET.map((row) => (
              <div
                key={row.k}
                className="flex items-baseline justify-between gap-6 border-b border-background/15 py-4"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-background/55">
                  {row.k}
                </span>
                <span className="text-right text-[13px] text-background/90">{row.v}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
