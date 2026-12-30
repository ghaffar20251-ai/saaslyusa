import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ReviewDirectory } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/reviews/")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () => pageHead("Software Reviews", "Browse software guides for your business.", "/reviews", { noindex: true }),
  component: Reviews,
});
function Reviews() {
  const search = Route.useSearch();
  return <ReviewDirectory query={search.q ?? ""} category={search.category ?? ""} />;
}
