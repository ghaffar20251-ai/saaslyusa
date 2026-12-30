import { createFileRoute } from "@tanstack/react-router";
import { BestSoftware } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/best-software/")({
  head: () =>
    pageHead(
      "Find Your Software Match",
      "Choose a category to find a starting point for your software shortlist.", "/best-software", { noindex: true }),
  component: BestSoftware,
});
