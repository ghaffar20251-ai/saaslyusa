import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServiceDetail } from "@/components/saasly/pages";
import { breadcrumbSchema, jsonLdScript, pageHead, services } from "@/lib/catalog";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => { const service = services.find((item) => item.slug === params.slug); if (!service) throw notFound(); return service; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(loaderData.title, loaderData.excerpt, `/services/${loaderData.slug}`, { noindex: true }), scripts: [jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:"Services",path:"/services"},{name:loaderData.title,path:`/services/${loaderData.slug}`}]))] } : pageHead("Service not found", "This service was not found.", "/", { noindex: true }),
  component: Page,
  notFoundComponent: () => <p className="container page-body">This service was not found.</p>,
});
function Page() { const service = Route.useLoaderData(); return <ServiceDetail slug={service.slug} />; }
