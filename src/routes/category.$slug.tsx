import { createFileRoute, notFound } from "@tanstack/react-router";
import { CategoryPage } from "@/components/saasly/pages";
import { breadcrumbSchema, categories, jsonLdScript, pageHead } from "@/lib/catalog";
export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => { const category = categories.find((item) => item.slug === params.slug); if (!category) throw notFound(); return category; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(loaderData.fullName, loaderData.description, `/category/${loaderData.slug}`, { noindex: true }), scripts: [jsonLdScript(breadcrumbSchema([{name:"Home",path:"/"},{name:loaderData.fullName,path:`/category/${loaderData.slug}`}]))] } : pageHead("Category not found", "This category was not found.", "/", { noindex: true }),
  component: Page,
  notFoundComponent: () => <p className="container page-body">This category was not found.</p>,
});
function Page() { const category = Route.useLoaderData(); return <CategoryPage slug={category.slug} />; }
