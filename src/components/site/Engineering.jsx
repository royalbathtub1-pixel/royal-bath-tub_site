import { Image } from "@/components/ui/image";
import Parallax from "@/components/site/Parallax";
import Reveal from "@/components/site/Reveal";
import { JET_IMAGE, PILLARS } from "@/lib/designs";

export default function Engineering() {
  return (
    <section className="relative overflow-x-clip bg-foreground text-background">
      <div className="grain-overlay" />
      <div className="shell relative py-24 lg:py-32">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/60">
              03 · Engineering
            </p>
            <h2 className="mt-5 max-w-[15ch] text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.92]">
              Standard Jacuzzi specification.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="max-w-[360px] text-[14px] leading-relaxed text-background/70">
              Every Jacuzzi-equipped model is built to a consistent base specification in our
              Lahore factory and backed by a 2-year warranty, excluding the motor.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <div className="overflow-hidden">
                <Parallax offset={24}>
                  <Image
                    src={JET_IMAGE}
                    alt="Close-up detail of a Jacuzzi water jet nozzle"
                    className="aspect-[3/2] w-full scale-[1.12] object-cover"
                  />
                </Parallax>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-background/15">
              {PILLARS.map((pillar, i) => (
                <Reveal
                  key={pillar.index}
                  delay={i * 0.06}
                  className="group border-b border-background/15 py-7"
                >
                  <div className="flex gap-6">
                    <span className="pt-1 font-mono text-[11px] text-background/55">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="text-[19px] font-medium tracking-[-0.02em]">{pillar.title}</h3>
                      <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-background/70">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
