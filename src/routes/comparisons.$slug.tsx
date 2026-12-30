import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComparisonArticle } from "@/components/saasly/pages";
import { breadcrumbSchema, comparisons, faqSchema, jsonLdScript, pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/comparisons/$slug")({
  loader: ({ params }) => {
    const item = comparisons.find((c) => c.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => loaderData ? {
    ...pageHead(loaderData.title, loaderData.excerpt, `/comparisons/${loaderData.slug}`, { noindex: true }),
    scripts: [
      jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:"Comparisons",path:"/comparisons"},{name:loaderData.title,path:`/comparisons/${loaderData.slug}`}])),
      jsonLdScript(faqSchema([{question:`Which is better, ${loaderData.a} or ${loaderData.b}?`,answer:loaderData.verdict},{question:`When should I choose ${loaderData.a}?`,answer:loaderData.chooseA},{question:`When should I choose ${loaderData.b}?`,answer:loaderData.chooseB}])),
    ],
  } : pageHead("Comparison not found", "This comparison was not found.", "/", { noindex: true }),
  component: Article,
  notFoundComponent: () => (
    <p className="container page-body">This comparison preview was not found.</p>
  ),
  errorComponent: () => (
    <p className="container page-body">This comparison could not load. Please refresh.</p>
  ),
});
function Article() {
  return <ComparisonArticle item={Route.useLoaderData()} />;
}
