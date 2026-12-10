import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { COLLECTIONS } from "@/lib/designs";
import { BUSINESS, TELEPHONE_HREF, TELEPHONE_NUMBER, waLink } from "@/lib/business";

const EXPLORE = [
  { label: "Discover", to: "/" },
  { label: "All designs", to: "/designs" },
  { label: "Our story", to: "/about" },
  { label: "The studio", to: "/", hash: "studio" },
  { label: "Enquiry bag", to: "/bag" },
];

const SERVICE = [
  { label: "Contact & Factory", to: "/contact" },
  { label: "Bathtub Manufacturing", to: "/bathtub-manufacturer-pakistan" },
  { label: "Jacuzzi Prices", to: "/guides/jacuzzi-prices-pakistan" },
  { label: "Delivery & Ordering", to: "/guides/delivery-and-ordering-guide" },
  { label: "Questions", to: "/faq" },
  { label: "All Guides", to: "/guides" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-display text-[20px] font-semibold uppercase tracking-[-0.02em]">
              Royal Bath Tub
            </p>
            <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-muted-foreground">
              Factory-direct manufacturer of Jacuzzis and freestanding bathtubs in Lahore since{" "}
              {BUSINESS.foundedYear}. 32 active moulds with {BUSINESS.deliveryDays} nationwide
              delivery across Pakistan.
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Factory · {BUSINESS.shortAddress}, {BUSINESS.postalCode} (No showroom)
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={TELEPHONE_HREF}
                aria-label={`Call ${TELEPHONE_NUMBER}`}
                title={`Call ${TELEPHONE_NUMBER}`}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-3.5 text-[12px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{TELEPHONE_NUMBER}</span>
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Royal Bath Tub"
                title="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal Bath Tub on Instagram"
                title="Instagram (@royalbathtub1)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal Bath Tub on Facebook"
                title="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Factory directions on Google Maps"
                title="Factory directions"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-[11px] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Map</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="meta">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    hash={item.hash}
                    className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="meta">Collections</p>
            <ul className="mt-4 space-y-2.5">
              {COLLECTIONS.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    to={collection.path}
                    className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {collection.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="meta">Service</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICE.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    hash={item.hash}
                    className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            © 2026 Royal Bath Tub · Made in Lahore
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/cancellation-and-returns"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Cancellation &amp; Delivery
            </Link>
            <Link
              to="/privacy"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
