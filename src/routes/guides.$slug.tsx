import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleDetail } from "@/components/saasly/pages";
import { breadcrumbSchema, guides, jsonLdScript, pageHead, siteUrl } from "@/lib/catalog";
export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => { const article = guides.find((item) => item.slug === params.slug); if (!article) throw notFound(); return article; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(loaderData.title, loaderData.excerpt, `/guides/${loaderData.slug}`, { noindex: true }), scripts: [jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:"Guides",path:"/guides"},{name:loaderData.title,path:`/guides/${loaderData.slug}`}])), jsonLdScript({"@context":"https://schema.org","@type":"Article",headline:loaderData.title,description:loaderData.excerpt,author:{"@type":"Organization",name:loaderData.author},dateModified:loaderData.updatedAt,mainEntityOfPage:`${siteUrl}/guides/${loaderData.slug}`})] } : pageHead("Guide not found", "This guide was not found.", "/", { noindex: true }),
  component: Page,
  notFoundComponent: () => <p className="container page-body">This guide was not found.</p>,
});
function Page() { return <ArticleDetail article={Route.useLoaderData()} kind="guides" />; }
