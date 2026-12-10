import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/delivery-installation")({
  beforeLoad: () => {
    throw redirect({ href: "/guides/delivery-and-ordering-guide", statusCode: 308 });
  },
});
