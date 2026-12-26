import { createFileRoute } from "@tanstack/react-router";
import { Methodology } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/how-we-review")({
  head: () =>
    pageHead(
      "How We Review",
      "The proposed transparent framework behind SaaSly USA software reviews.", "/how-we-review",
    ),
  component: Methodology,
});
