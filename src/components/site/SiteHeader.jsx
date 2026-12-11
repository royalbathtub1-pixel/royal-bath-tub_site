import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/business";
import { useCart } from "@/lib/cart";
import { trackWhatsAppClick } from "@/lib/analytics";

const NAV = [
  { label: "Freestanding Bathtubs", to: "/collections/freestanding-bathtubs" },
  { label: "Corner Jacuzzi", to: "/collections/corner-jacuzzi" },
  { label: "Rectangular Jacuzzi", to: "/collections/rectangular-jacuzzi" },
  { label: "All Designs", to: "/designs" },
  { label: "The Studio", to: "/studio" },
  { label: "Prices & Ordering", to: "/guides/jacuzzi-prices-pakistan" },
];

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (s) => s.pathname });
  const { count } = useCart();
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "border-b border-border/80 bg-background/85 backdrop-blur-xl"
            : "border-b border-transparent"
        )}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-4 lg:h-[78px]">
          <Link to="/" className="group flex items-center" onClick={() => setOpen(false)}>
            <img src="/logo/logo.webp" alt="Royal Bath Tub" className="h-9 w-auto object-contain" />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                className={cn(
                  "relative whitespace-nowrap py-2 text-[12.5px] tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground xl:text-[13px]",
                  pathname === item.to && !item.hash && "text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/bag"
              aria-label={`Enquiry bag (${count} ${count === 1 ? "item" : "items"})`}
              onClick={() => setOpen(false)}
              className="relative flex h-11 items-center gap-2 rounded-full border border-border px-3.5 text-[12px] uppercase tracking-[0.12em] transition-colors hover:border-foreground"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="font-mono text-[11px]">{count}</span>
            </Link>
            <a
              href={waLink("Hello Royal Bath Tub, I would like to inquire about your bathtubs.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  buttonLocation: "site_header",
                  pageType: pathname === "/" ? "home" : "site",
                  enquiryContext: "header_cta",
                })
              }
              className="hidden items-center gap-2 rounded-full border border-border px-4 py-2.5 text-[12px] uppercase tracking-[0.12em] transition-colors hover:border-foreground sm:flex"
            >
              WhatsApp
            </a>
            <button
              ref={toggleBtnRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-background px-6 pt-24 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col gap-1">
              {NAV.concat([
                { label: "Delivery & Ordering", to: "/guides/delivery-and-ordering-guide" },
                { label: "Guides", to: "/guides" },
                { label: `Bag (${count})`, to: "/bag" },
                { label: "Contact", to: "/contact" },
              ]).map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={item.to}
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="block border-b border-border py-4 font-display text-[30px] leading-none tracking-[-0.03em]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
              32 active moulds, factory-direct in Lahore. 20 working days total delivery time.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
