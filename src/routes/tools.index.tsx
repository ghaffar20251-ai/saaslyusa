import { createFileRoute } from "@tanstack/react-router";
import { ToolsDirectory } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/tools/")({ head: () => pageHead("Software Tools", "Browse SaaSly USA software tool profiles.", "/tools", { noindex: true }), component: ToolsDirectory });
