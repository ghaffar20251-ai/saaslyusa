import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleDetail } from "@/components/saasly/pages";
import { breadcrumbSchema, jsonLdScript, pageHead, posts, siteUrl } from "@/lib/catalog";
export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => { const article = posts.find((item) => item.slug === params.slug); if (!article) throw notFound(); return article; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(loaderData.title, loaderData.excerpt, `/blog/${loaderData.slug}`, { noindex: true }), scripts: [jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:"Blog",path:"/blog"},{name:loaderData.title,path:`/blog/${loaderData.slug}`}])), jsonLdScript({"@context":"https://schema.org","@type":"Article",headline:loaderData.title,description:loaderData.excerpt,author:{"@type":"Organization",name:loaderData.author},dateModified:loaderData.updatedAt,mainEntityOfPage:`${siteUrl}/blog/${loaderData.slug}`})] } : pageHead("Article not found", "This article was not found.", "/", { noindex: true }),
  component: Page,
  notFoundComponent: () => <p className="container page-body">This article was not found.</p>,
});
function Page() { return <ArticleDetail article={Route.useLoaderData()} kind="blog" />; }
