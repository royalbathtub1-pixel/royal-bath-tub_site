import { Link } from "@tanstack/react-router";
import DesignCard from "@/components/site/DesignCard";
import Reveal from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export default function Gallery({ designs, limit = 6, showAll = true }) {
  const shown = designs.slice(0, limit);

  return (
    <section className="shell pb-24 lg:pb-36">
      <Reveal className="flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">02 · Selected moulds</p>
          <h2 className="mt-5 max-w-xl text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.92]">
            The catalogue, uncluttered.
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <p className="max-w-[300px] text-[14px] leading-relaxed text-muted-foreground">
            A selection from our 32 active moulds, priced factory-direct with Jacuzzi systems
            fitted where specified.
          </p>
          {showAll && (
            <Link to="/designs" className="btn btn-ghost shrink-0">
              All designs
            </Link>
          )}
        </div>
      </Reveal>

      <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((design, i) => (
          <Reveal key={design.slug} delay={(i % 3) * 0.06} className={cn(i % 2 === 1 && "sm:mt-10")}>
            <DesignCard design={design} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
