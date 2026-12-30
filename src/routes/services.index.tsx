import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead(
      "Software Services",
      "Explore software selection services.", "/services", { noindex: true }),
  component: Services,
});
