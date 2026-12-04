import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

// Shown while a route is resolving. A wordmark, a sweeping signal bar and a quiet label —
// not a generic spinner.
export default function PendingLoader() {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <motion.span
          className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium tracking-[-0.03em]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          Royal Bath Tub
        </motion.span>

        <div className="relative h-px w-[220px] overflow-hidden bg-border">
          <motion.span
            className="absolute inset-y-0 left-0 w-1/3 bg-signal"
            initial={{ left: "-34%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 0.85, repeat: Infinity, ease: EASE }}
          />
        </div>

        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          Casting the next page
        </motion.span>
      </div>
    </div>
  );
}