import { createFileRoute } from "@tanstack/react-router";
import { COLLECTIONS, DESIGNS } from "@/lib/designs";
import { SITE_URL } from "@/lib/business";

export const SITEMAP_GUIDES = [
  "/guides/jacuzzi-prices-pakistan",
  "/guides/corner-jacuzzi-buying-guide",
  "/guides/jacuzzi-dimensions-doorway",
  "/guides/straight-jacuzzi-buying-guide",
  "/guides/freestanding-bathtub-buying-guide",
  "/guides/jacuzzi-installation-pakistan",
  "/guides/jacuzzi-maintenance-guide",
  "/guides/delivery-and-ordering-guide",
  "/guides/jacuzzi-accessories-add-ons-guide",
];

export const SITEMAP_CORE_PAGES = [
  "/",
  "/designs",
  "/studio",
  "/guides",
  "/bathtub-manufacturer-pakistan",
  "/contact",
  "/about",
  "/faq",
  "/cancellation-and-returns",
  "/privacy",
  "/terms",
];

export function buildSitemapPaths() {
  return [
    ...SITEMAP_CORE_PAGES,
    ...COLLECTIONS.map((c) => c.path),
    ...SITEMAP_GUIDES,
    ...DESIGNS.map((d) => `/designs/${d.slug}`),
  ];
}

export function buildSitemapXml() {
  const paths = buildSitemapPaths();

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`).join("\n")}
</urlset>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemapXml(), {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600, s-maxage=3600",
          },
        }),
    },
  },
});
