import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/contact")({ head: () => pageHead("Contact SaaSly USA", "Contact SaaSly USA about corrections, partnerships and advertising.", "/contact"), component: Contact });
