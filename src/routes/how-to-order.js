import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/how-to-order")({
  beforeLoad: () => {
    throw redirect({ href: "/guides/delivery-and-ordering-guide", statusCode: 308 });
  },
});
