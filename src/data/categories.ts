import type { Category } from "./types";

export const categories: Category[] = [
  { slug: "crm", name: "CRM Software", shortName: "CRM", description: "Track leads, pipelines and customer conversations in one place.", intro: "CRM software helps US sales and service teams keep every lead, deal and customer note visible. Compare ease of setup, automation, reporting and the real cost as your team grows." },
  { slug: "accounting", name: "Accounting Software", shortName: "Accounting", description: "Invoicing, expenses, payroll connections and clean books for small teams.", intro: "Accounting platforms differ in bank feeds, invoicing, inventory, payroll add-ons and accountant access. Use these hubs to narrow the shortlist before you connect real financial data." },
  { slug: "project-management", name: "Project Management", shortName: "Project Management", description: "Plan work, assign owners and see deadlines without spreadsheet chaos.", intro: "Project management tools should make ownership and deadlines obvious. Compare views, automations, guest access and reporting for the way your team actually works." },
  { slug: "email-marketing", name: "Email Marketing", shortName: "Email Marketing", description: "Newsletters, automations and audience growth tools for US businesses.", intro: "Email marketing software ranges from simple newsletters to full automation suites. Compare deliverability controls, forms, segmentation, templates and pricing by contacts." },
  { slug: "hr-payroll", name: "HR & Payroll", shortName: "HR & Payroll", description: "Hiring, onboarding, benefits and payroll workflows for growing employers.", intro: "HR and payroll platforms carry compliance weight, so accuracy and support matter as much as features. Compare payroll coverage, benefits administration, onboarding and employee self-service." },
  { slug: "ai-tools", name: "AI Tools", shortName: "AI Tools", description: "Practical AI assistants, automation and writing tools for business teams.", intro: "AI tools are most useful when they remove a specific bottleneck. Compare workflow fit, data controls, integrations and whether the output still needs human review." },
];

export const categoryBySlug = (slug: string) => categories.find((category) => category.slug === slug);
