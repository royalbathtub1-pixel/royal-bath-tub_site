import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import { getDesign } from "@/lib/designs";
import { resolveLeakedSitePath } from "@/routes/_site.$";

const handler = createStartHandler((ctx) => defaultStreamHandler(ctx));

export default {
  fetch: (request, ...args) => {
    const url = new URL(request.url);
    const { pathname } = url;

    // Handle leaked internal /_site/* paths before TanStack Router's pathless _site layout.
    if (pathname === "/_site" || pathname.startsWith("/_site/")) {
      const target = resolveLeakedSitePath(pathname.slice("/_site".length));
      if (target) {
        return Response.redirect(new URL(target, url.origin), 308);
      }
      return new Response("Not Found", { status: 404 });
    }

    // Handle legacy /shop/<slug> before /shop route matching.
    if (pathname.startsWith("/shop/")) {
      const slug = pathname.slice("/shop/".length).replace(/^\/+|\/+$/g, "");
      if (slug && !slug.includes("/") && getDesign(slug)) {
        return Response.redirect(new URL(`/designs/${slug}`, url.origin), 308);
      }
      return new Response("Not Found", { status: 404 });
    }

    // Avoid a 307 trailing-slash hop before the /delivery-installation 308 redirect.
    if (pathname === "/delivery-installation/") {
      return Response.redirect(new URL("/guides/delivery-and-ordering-guide", url.origin), 308);
    }

    return handler(request, ...args);
  },
};
