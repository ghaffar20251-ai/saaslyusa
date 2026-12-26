import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/about")({ head: () => pageHead("About SaaSly USA", "How SaaSly USA helps US small businesses choose software.", "/about"), component: About });
