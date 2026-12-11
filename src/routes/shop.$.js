import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { getDesign } from "@/lib/designs";

export const Route = createFileRoute("/shop/$")({
  beforeLoad: ({ params }) => {
    const slug = String(params._splat || "").replace(/^\/+|\/+$/g, "");
    if (slug.toLowerCase() === "italian") {
      throw redirect({ href: "/collections/rectangular-jacuzzi", statusCode: 308 });
    }
    if (slug && !slug.includes("/") && getDesign(slug)) {
      throw redirect({ href: `/designs/${slug}`, statusCode: 308 });
    }
    throw notFound();
  },
});
