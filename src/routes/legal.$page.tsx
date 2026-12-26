import { createFileRoute, notFound } from "@tanstack/react-router";
import { LegalPage } from "@/components/saasly/pages";
import { pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/legal/$page")({
  loader: ({ params }) => {
    const labels: Record<string, string> = {
      "affiliate-disclosure": "Affiliate Disclosure",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      "advertising-disclosure": "Advertising Disclosure",
    };
    const title = labels[params.page];
    if (!title) throw notFound();
    return { title, page: params.page };
  },
  head: ({ loaderData }) =>
    pageHead(loaderData?.title ?? "Page not found", "SaaSly USA transparency and policy preview.", loaderData ? `/legal/${loaderData.page}` : "/legal"),
  component: Legal,
  notFoundComponent: () => <p className="container page-body">This policy page was not found.</p>,
  errorComponent: () => (
    <p className="container page-body">This policy could not load. Please refresh.</p>
  ),
});
function Legal() {
  return <LegalPage info={Route.useLoaderData()} />;
}
