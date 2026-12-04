import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import Magnetic from "@/components/site/Magnetic";
import { BUSINESS } from "@/lib/business";

const EASE = [0.16, 1, 0.3, 1];
const LINES = ["The last", "bathtub you'll", "ever need."];
const PROOF = [
  "32 active moulds",
  `${BUSINESS.sheetThickness} acrylic sheet`,
  `${BUSINESS.deliveryDays} delivery`,
  "2-yr warranty (excl. motor)",
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-background pt-[96px] pb-14 sm:pt-[116px] lg:pt-[132px] lg:pb-20">
      <div className="shell">
        <div className="flex items-start justify-between gap-6">
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="eyebrow"
          >
            Lahore · Factory direct since {BUSINESS.foundedYear}
          </motion.p>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="meta hidden sm:block"
          >
            Est. {BUSINESS.foundedYear} · 32 moulds
          </motion.p>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-medium leading-[0.9] tracking-[-0.04em]">
              {LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.0, delay: 0.1 + i * 0.09, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
              className="mt-6 max-w-[44ch] text-[15px] leading-[1.65] text-muted-foreground sm:text-[16px]"
            >
              Corner Jacuzzis, rectangular Jacuzzis, and freestanding bathtubs manufactured in{" "}
              {BUSINESS.sheetThickness} acrylic sheet on a stainless steel frame in Lahore.
              Factory-direct pricing, {BUSINESS.deliveryDays} nationwide delivery across Pakistan,
              and a 2-year warranty, excluding the motor.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <Link to="/designs" className="btn btn-signal">
                  Browse the catalogue
                </Link>
              </Magnetic>
              <Link to="/" hash="process" className="btn btn-ghost">
                See how ordering works
              </Link>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5"
            >
              {PROOF.map((p, i) => (
                <span key={p} className="meta flex items-center gap-4">
                  {i > 0 ? (
                    <>
                      <span className="h-1 w-1 shrink-0 rounded-full bg-signal/70" />
                      {p}
                    </>
                  ) : (
                    p
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-sm bg-secondary">
              <img
                src="/images/editorial/hero-bg.webp"
                alt="Royal Bath Tub acrylic Jacuzzi bathtub"
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
