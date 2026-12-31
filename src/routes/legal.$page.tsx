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
  head: ({ loaderData }) => {
    const descriptions: Record<string, string> = {
      privacy: "SaaSly USA privacy policy: contact form data, the on-page chatbot, cookies and what we never collect.",
      terms: "SaaSly USA terms of use: guides are general information, verify pricing and terms with the vendor before buying.",
      "affiliate-disclosure": "SaaSly USA affiliate disclosure: some links may earn a commission at no extra cost, and never buy rankings.",
      "advertising-disclosure": "SaaSly USA advertising disclosure: no guest posts, sponsored articles, paid links or paid rankings.",
    };
    return pageHead(
      loaderData?.title ?? "Page not found",
      (loaderData && descriptions[loaderData.page]) || "SaaSly USA transparency, privacy and terms.",
      loaderData ? `/legal/${loaderData.page}` : "/legal",
    );
  },
  component: Legal,
  notFoundComponent: () => <p className="container page-body">This policy page was not found.</p>,
  errorComponent: () => (
    <p className="container page-body">This policy could not load. Please refresh.</p>
  ),
});
function Legal() {
  return <LegalPage info={Route.useLoaderData()} />;
}
