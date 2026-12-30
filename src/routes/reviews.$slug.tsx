import { createFileRoute, notFound } from "@tanstack/react-router";
import { ReviewArticle } from "@/components/saasly/pages";
import { breadcrumbSchema, faqSchema, jsonLdScript, pageHead, siteUrl, tools } from "@/lib/catalog";
export const Route = createFileRoute("/reviews/$slug")({
  loader: ({ params }) => {
    const tool = tools.find((t) => t.slug === params.slug);
    if (!tool) throw notFound();
    return tool;
  },
  head: ({ loaderData }) => loaderData ? {
    ...pageHead(`${loaderData.name} Review`, loaderData.description, `/reviews/${loaderData.slug}`, { noindex: true }),
    scripts: [
      jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:"Reviews",path:"/reviews"},{name:`${loaderData.name} Review`,path:`/reviews/${loaderData.slug}`}])),
      jsonLdScript({ "@context":"https://schema.org", "@type":"Review", itemReviewed:{"@type":"SoftwareApplication",name:loaderData.name,applicationCategory:loaderData.category}, author:{"@type":"Organization",name:"SaaSly USA Editorial Team"}, dateModified:loaderData.lastUpdated, reviewBody:loaderData.description, url:`${siteUrl}/reviews/${loaderData.slug}` }),
      jsonLdScript(faqSchema([{question:`Who is ${loaderData.name} best for?`,answer:loaderData.bestFor},{question:`Does ${loaderData.name} have a free plan?`,answer:loaderData.freePlan}])),
    ],
  } : pageHead("Review not found", "This software review was not found.", "/", { noindex: true }),
  component: Article,
  notFoundComponent: () => (
    <p className="container page-body">This software preview was not found.</p>
  ),
  errorComponent: () => (
    <p className="container page-body">This preview could not load. Please refresh.</p>
  ),
});
function Article() {
  return <ReviewArticle tool={Route.useLoaderData()} />;
}
