import { createFileRoute } from "@tanstack/react-router";
import { GuidesDirectory } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/guides/")({ head: () => pageHead("Software Buying Guides", "Practical software buying guides for US small businesses.", "/guides", { noindex: true }), component: GuidesDirectory });
