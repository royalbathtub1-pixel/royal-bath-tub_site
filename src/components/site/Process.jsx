import Reveal from "@/components/site/Reveal";
import { STEPS } from "@/lib/designs";

export default function Process() {
  return (
    <section id="process" className="border-y border-border bg-secondary/60">
      <div className="shell py-24 lg:py-32">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">05 · Order flow</p>
            <h2 className="mt-5 max-w-xl text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.92]">
              Five steps, 20 working days.
            </h2>
          </div>
          <p className="max-w-[330px] text-[14px] leading-relaxed text-muted-foreground">
            Direct factory ordering via WhatsApp. No showroom middlemen; we confirm your
            configuration and delivery charges for your city before production begins.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px border-t border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.05} className="bg-background p-6 lg:p-7">
              <div className="flex h-full flex-col">
                <span className="font-mono text-[11px] text-signal">{step.index}</span>
                <h3 className="mt-6 text-[17px] font-medium tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
