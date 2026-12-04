import { createFileRoute } from "@tanstack/react-router";
import { buildSitemapXml } from "@/routes/sitemap[.]xml";

export { buildSitemapXml };

export const Route = createFileRoute("/sitemap")({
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
