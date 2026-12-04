import { BUSINESS } from "@/lib/business";

const ITEMS = [
  "Factory direct",
  "No showroom",
  "2-year warranty (excl. motor)",
  `${BUSINESS.deliveryDays} nationwide delivery`,
  `${BUSINESS.sheetThickness} acrylic sheet`,
  "Stainless steel frame",
  "Made in Lahore",
  "Order on WhatsApp",
];

export default function Ticker() {
  const run = [...ITEMS, ...ITEMS];

  return (
    <div className="mt-16 overflow-hidden border-y border-border bg-foreground py-4 text-background lg:mt-24">
      <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
        {run.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center">
            <span className="whitespace-nowrap px-7 font-mono text-[10px] uppercase tracking-[0.28em]">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-signal" />
          </span>
        ))}
      </div>
    </div>
  );
}
