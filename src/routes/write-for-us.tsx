import { createFileRoute } from "@tanstack/react-router";
import { WriteForUs } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/write-for-us")({
  head: () =>
    pageHead("Editorial Policy", "SaaSly USA editorial policy: we do not accept guest posts, sponsored articles or paid links.", "/write-for-us", { noindex: true }),
  component: WriteForUs,
});
