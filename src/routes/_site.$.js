import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { COLLECTIONS, getDesign } from "@/lib/designs";
import { SITEMAP_CORE_PAGES, SITEMAP_GUIDES } from "@/routes/sitemap[.]xml";

const VALID_STATIC_PATHS = new Set([
  ...SITEMAP_CORE_PAGES.filter((p) => p !== "/"),
  ...COLLECTIONS.map((c) => c.path),
  ...SITEMAP_GUIDES,
]);

export function resolveLeakedSitePath(splat = "") {
  const cleaned = `/${String(splat).replace(/^\/+|\/+$/g, "")}`;
  if (cleaned === "/") return "/";
  if (VALID_STATIC_PATHS.has(cleaned)) return cleaned;

  const designMatch = cleaned.match(/^\/designs\/([^/]+)$/);
  if (designMatch && getDesign(designMatch[1])) {
    return `/designs/${designMatch[1]}`;
  }
  return null;
}

export const Route = createFileRoute("/_site/$")({
  beforeLoad: ({ params }) => {
    const target = resolveLeakedSitePath(params._splat);
    if (target) {
      throw redirect({ href: target, statusCode: 308 });
    }
    throw notFound();
  },
});
