import { createFileRoute } from "@tanstack/react-router";
import { Methodology } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/how-we-review")({
  head: () =>
    pageHead(
      "How We Review",
      "The transparent framework behind SaaSly USA software guides: sources named, limits stated, affiliate links disclosed.", "/how-we-review",
    ),
  component: Methodology,
});
