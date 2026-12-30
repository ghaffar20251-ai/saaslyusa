import { createFileRoute } from "@tanstack/react-router";
import { BlogDirectory } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead(
      "Business Software Guides",
      "Practical starting points for choosing software for your business.", "/blog", { noindex: true }),
  component: BlogDirectory,
});
