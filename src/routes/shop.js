import { createFileRoute, redirect } from "@tanstack/react-router";

const CATEGORY_MAP = {
  "corner-jacuzzis": "/collections/corner-jacuzzi",
  "straight-jacuzzis": "/collections/rectangular-jacuzzi",
  "freestanding-bathtubs": "/collections/freestanding-bathtubs",
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search) => ({
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  beforeLoad: ({ search }) => {
    const target = (search.category && CATEGORY_MAP[search.category]) || "/designs";
    throw redirect({ href: target, statusCode: 308 });
  },
});
