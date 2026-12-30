import { createFileRoute, notFound } from "@tanstack/react-router";
import { ToolProfile } from "@/components/saasly/pages";
import { breadcrumbSchema, jsonLdScript, pageHead, tools } from "@/lib/catalog";
export const Route = createFileRoute("/tools/$slug")({
  loader: ({ params }) => { const tool = tools.find((item) => item.toolSlug === params.slug); if (!tool) throw notFound(); return tool; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(`${loaderData.name} Tool Profile`, loaderData.description, `/tools/${loaderData.toolSlug}`, { noindex: true }), scripts: [jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:"Tools",path:"/tools"},{name:loaderData.name,path:`/tools/${loaderData.toolSlug}`}]))] } : pageHead("Tool not found", "This tool profile was not found.", "/", { noindex: true }),
  component: Page,
  notFoundComponent: () => <p className="container page-body">This tool profile was not found.</p>,
});
function Page() { const tool = Route.useLoaderData(); return <ToolProfile slug={tool.toolSlug} />; }
