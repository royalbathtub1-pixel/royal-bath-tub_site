import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/faqs")({
  beforeLoad: () => {
    throw redirect({ href: "/faq", statusCode: 308 });
  },
});
