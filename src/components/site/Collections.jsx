import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { COLLECTIONS } from "@/lib/designs";
import { pkr } from "@/lib/format";

export default function Collections() {
  return (
    <section id="collections" className="shell py-24 lg:py-36">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">01 · Collections</p>
          <h2 className="mt-5 max-w-xl text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.92]">
            Three architectures.
          </h2>
        </div>
        <p className="max-w-[330px] text-[14px] leading-relaxed text-muted-foreground">
          Every design descends from one of three shell geometries. Pick the shape your bathroom
          can carry, then the mould inside it, at the price the factory quotes, not a
          showroom's.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-5">
        {COLLECTIONS.map((collection, i) => (
          <Reveal key={collection.slug} delay={i * 0.08}>
            <Link
              to="/designs"
              search={{ collection: collection.slug }}
              className="group block"
            >
              <div className="relative overflow-hidden bg-secondary">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  className="aspect-[3/4] w-full object-cover transition-transform group-hover:scale-[1.05]"
                  style={{ transitionDuration: "1200ms", transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <span className="rounded-full bg-background/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] backdrop-blur-md">
                    {collection.moulds} moulds
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-background/80">
                    {collection.dims}
                  </span>
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="meta">{collection.index}</p>
                  <h3 className="mt-2 text-[20px] font-medium tracking-[-0.03em]">
                    {collection.name}
                  </h3>
                </div>
                <p className="pt-5 text-right text-[13px] text-muted-foreground">
                  from
                  <br />
                  <span className="text-foreground">{pkr(collection.from)}</span>
                </p>
              </div>
              <p className="mt-3 max-w-[34ch] text-[13px] leading-relaxed text-muted-foreground">
                {collection.blurb}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}