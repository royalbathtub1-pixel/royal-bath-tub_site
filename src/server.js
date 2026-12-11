import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import { getDesign } from "@/lib/designs";
import { resolveLeakedSitePath } from "@/routes/_site.$";

const handler = createStartHandler((ctx) => defaultStreamHandler(ctx));

const SHOP_CATEGORY_MAP = {
  "corner-jacuzzis": "/collections/corner-jacuzzi",
  "straight-jacuzzis": "/collections/rectangular-jacuzzi",
  "freestanding-bathtubs": "/collections/freestanding-bathtubs",
};

const EXACT_REDIRECTS = {
  "/how-to-order": "/guides/delivery-and-ordering-guide",
  "/how-to-order/": "/guides/delivery-and-ordering-guide",
  "/delivery-installation": "/guides/delivery-and-ordering-guide",
  "/delivery-installation/": "/guides/delivery-and-ordering-guide",
  "/faqs": "/faq",
  "/faqs/": "/faq",
};

export default {
  fetch: (request, ...args) => {
    const url = new URL(request.url);
    const { pathname } = url;

    // Enforce single preferred www origin in production.
    if (url.hostname === "royalbathtub.com") {
      return Response.redirect(`https://www.royalbathtub.com${pathname}${url.search}`, 308);
    }

    // Handle leaked internal /_site/* paths before TanStack Router's pathless _site layout.
    if (pathname === "/_site" || pathname.startsWith("/_site/")) {
      const target = resolveLeakedSitePath(pathname.slice("/_site".length));
      if (target) {
        return Response.redirect(new URL(target, url.origin), 308);
      }
      return new Response("Not Found", { status: 404 });
    }

    // Handle legacy /shop and /shop/ with optional ?category= mapping.
    if (pathname === "/shop" || pathname === "/shop/") {
      const category = url.searchParams.get("category");
      const target = (category && SHOP_CATEGORY_MAP[category]) || "/designs";
      return Response.redirect(new URL(target, url.origin), 308);
    }

    // Handle legacy /shop/<slug> before /shop route matching.
    if (pathname.startsWith("/shop/")) {
      const slug = pathname.slice("/shop/".length).replace(/^\/+|\/+$/g, "");
      if (slug.toLowerCase() === "italian") {
        return Response.redirect(new URL("/collections/rectangular-jacuzzi", url.origin), 308);
      }
      if (slug && !slug.includes("/") && getDesign(slug)) {
        return Response.redirect(new URL(`/designs/${slug}`, url.origin), 308);
      }
      return new Response("Not Found", { status: 404 });
    }

    if (EXACT_REDIRECTS[pathname]) {
      return Response.redirect(new URL(EXACT_REDIRECTS[pathname], url.origin), 308);
    }

    return handler(request, ...args);
  },
};
