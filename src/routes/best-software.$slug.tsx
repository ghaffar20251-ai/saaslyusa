import { createFileRoute, notFound } from "@tanstack/react-router";
import { BestDetail } from "@/components/saasly/pages";
import { bestLists, breadcrumbSchema, faqSchema, jsonLdScript, pageHead, siteUrl } from "@/lib/catalog";
export const Route = createFileRoute("/best-software/$slug")({
  loader: ({ params }) => { const list = bestLists.find((item) => item.slug === params.slug); if (!list) throw notFound(); return list; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(loaderData.title, loaderData.excerpt, `/best-software/${loaderData.slug}`, { noindex: true }), scripts: [jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:"Best Software",path:"/best-software"},{name:loaderData.title,path:`/best-software/${loaderData.slug}`}])), jsonLdScript({"@context":"https://schema.org","@type":"ItemList",name:loaderData.title,itemListElement:loaderData.toolSlugs.map((slug,index)=>({"@type":"ListItem",position:index+1,url:`${siteUrl}/tools/${slug}`}))}), jsonLdScript(faqSchema([{question:"How were these picks ranked?",answer:"This sample ranking weighs fit, adoption speed, workflow depth and pricing shape."}]))] } : pageHead("Best software list not found", "This shortlist was not found.", "/", { noindex: true }),
  component: Page,
  notFoundComponent: () => <p className="container page-body">This shortlist was not found.</p>,
});
function Page() { const list = Route.useLoaderData(); return <BestDetail slug={list.slug} />; }
