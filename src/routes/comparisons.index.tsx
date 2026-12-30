import { createFileRoute } from "@tanstack/react-router";
import { ComparisonDirectory } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/comparisons/")({
  head: () =>
    pageHead("Software Comparisons", "Explore side-by-side software comparisons.", "/comparisons", { noindex: true }),
  component: ComparisonDirectory,
});
