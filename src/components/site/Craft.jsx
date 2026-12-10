import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { WORKSHOP_IMAGE } from "@/lib/designs";
import { BUSINESS } from "@/lib/business";

const NOTES = [
  { k: "Sheet", v: `${BUSINESS.sheetThickness} sanitary acrylic` },
  { k: "Frame", v: "Stainless steel frame" },
  { k: "Delivery", v: `${BUSINESS.deliveryDays} nationwide` },
  { k: "Warranty", v: BUSINESS.warranty },
];

export default function Craft() {
  return (
    <section id="craft" className="shell py-24 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <div className="overflow-hidden">
            <Image
              src={WORKSHOP_IMAGE}
              alt="Royal Bath Tub manufacturing workshop in Lahore"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
            {NOTES.map((note) => (
              <div key={note.k} className="border-t border-border pt-3">
                <p className="meta">{note.k}</p>
                <p className="mt-1.5 text-[13px]">{note.v}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-8">
          <Reveal>
            <p className="eyebrow">06 · The factory</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.92]">
              Built in Lahore.
              <br />
              Factory direct.
            </h2>
            <p className="mt-7 max-w-[46ch] text-[15px] leading-[1.75] text-muted-foreground">
              Established in {BUSINESS.foundedYear}, Royal Bath Tub is a bathtub and Jacuzzi
              manufacturer based on Bedian Road in Lahore, Pakistan. Every unit is made to order
              from 32 active fixed mould sizes—custom dimensions are not offered—using{" "}
              {BUSINESS.sheetThickness} sanitary acrylic on a stainless steel frame, with no
              separate showroom or dealer markup.
            </p>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.75] text-muted-foreground">
              Every order carries a {BUSINESS.warranty}. Total delivery time is{" "}
              {BUSINESS.deliveryDays} across Pakistan, with freight charges quoted separately by
              delivery address. Installation is not provided.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/designs" className="btn btn-ink">
                Browse designs
              </Link>
              <Link to="/about" className="btn btn-ghost">
                Read our factory story
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Talk to the factory
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
