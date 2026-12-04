import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";

// A signal-coloured hairline that sweeps across the top on every navigation —
// the visible "loading on click". Independent of actual load time, so it always
// fires, even for preloaded instant routes.
export default function NavProgress() {
  const pathname = useLocation({ select: (s) => s.pathname });
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    const t = setTimeout(() => setActive(false), 560);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-signal"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
    </AnimatePresence>
  );
}