import { createFileRoute } from "@tanstack/react-router";
import { WriteForUs } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/write-for-us")({
  head: () =>
    pageHead("Write for Us", "Preview the proposed guest-post guidelines for SaaSly USA.", "/write-for-us"),
  component: WriteForUs,
});
