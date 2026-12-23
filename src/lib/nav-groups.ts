import type { NavMegaMenuItem } from "@/lib/nav-content";

/** Categories for the header menus, listed by URL slug (the last path segment). */
const NAV_GROUPS: Record<string, [title: string, slugs: string][]> = {
  "/services": [
    ["Product & web", "custom-software-development software-development product-engineering saas-development web-application-development pwa-development marketplace-development ecommerce-development shopify-development headless-cms-development mvp-development product-discovery ui-ux-design white-label-development"],
    ["Mobile apps", "mobile-app-development ios-app-development android-app-development cross-platform-app-development"],
    ["AI & data", "ai-development ai-consulting ai-agent-development ai-automation machine-learning-computer-vision ai-app-rescue data-engineering business-intelligence data-migration"],
    ["Business systems", "crm-development erp-development odoo-zoho-customisation tally-integration gst-e-invoicing-integration upi-payment-gateway-integration whatsapp-automation api-development system-integration legacy-modernization"],
    ["Cloud, quality & security", "cloud-consulting devops qa-test-automation maintenance-and-support cybersecurity-consulting dpdp-compliance-services technical-due-diligence"],
    ["Hire a team", "dedicated-development-team staff-augmentation cto-as-a-service hire-react-developers hire-flutter-developers hire-node-js-developers hire-python-developers"],
  ],
  "/solutions": [
    ["Sales & customers", "build-crm build-real-estate-crm build-customer-portal build-helpdesk-system build-loyalty-platform build-field-sales-app build-field-service-software build-dealer-distributor-management"],
    ["Operations & supply", "build-erp build-inventory-software build-wms build-tms build-fleet-management-software build-procurement-software build-quality-compliance-software build-restaurant-management-software"],
    ["Finance & billing", "build-billing-gst-software build-pos build-subscription-billing-platform build-loan-management-system"],
    ["Commerce & platforms", "build-ecommerce-platform build-marketplace build-mobile-commerce-app build-food-delivery-app build-booking-platform build-appointment-scheduling-system build-saas"],
    ["AI & automation", "build-ai-agent build-ai-chatbot build-ai-assistant build-support-ai-copilot build-whatsapp-chatbot build-workflow-automation-platform build-bi-dashboards"],
    ["People, health & learning", "build-hrms build-applicant-tracking-system build-project-management-software build-document-management-system build-internal-tools build-lms build-school-management-system build-clinic-management-software build-telehealth-platform"],
  ],
  "/industries": [
    ["Finance", "fintech banking insurance wealth-management"],
    ["Commerce & consumer", "retail ecommerce-d2c food-and-beverage hospitality travel media-entertainment gaming events-ticketing sports-fitness"],
    ["Industry & logistics", "manufacturing logistics automotive aviation maritime-shipping energy-utilities agriculture telecom"],
    ["Property & construction", "real-estate construction proptech-facilities"],
    ["Health & education", "healthcare pharma-life-sciences education"],
    ["Services & public", "professional-services legal staffing-recruitment nonprofit government"],
  ],
};

export type NavGroup = { title: string; items: NavMegaMenuItem[] };

/** Splits a menu into its categories. Entries not listed above (e.g. added in the admin) go under
 *  "More", and empty categories are dropped. */
export function groupNavItems(hubHref: string, items: NavMegaMenuItem[]): NavGroup[] {
  // "Build CRM" reads as "CRM" inside the Solutions menu.
  const named = hubHref === "/solutions" ? items.map((i) => ({ ...i, label: i.label.replace(/^Build /, "") })) : items;
  const bySlug = new Map(named.map((item) => [item.href.split("/").pop() ?? "", item]));
  const groups: NavGroup[] = (NAV_GROUPS[hubHref] ?? []).map(([title, slugs]) => ({
    title,
    items: slugs.split(" ").flatMap((slug) => {
      const item = bySlug.get(slug);
      bySlug.delete(slug);
      return item ? [item] : [];
    }),
  }));
  groups.push({ title: groups.length ? "More" : "Browse", items: [...bySlug.values()] });
  return groups.filter((g) => g.items.length > 0);
}

/** The menu under the Blog link. Fixed pages, so it needs no database lookup. */
export const RESOURCE_GROUPS: NavGroup[] = [
  {
    title: "Learn",
    items: [
      { label: "Blog & guides", href: "/blog" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Free templates", href: "/freebies" },
      { label: "Technologies", href: "/technologies" },
      { label: "Locations", href: "/locations" },
    ],
  },
  {
    title: "Cost guides",
    items: [
      { label: "Mobile app cost", href: "/blog/mobile-app-development-cost-in-india" },
      { label: "Website cost", href: "/blog/website-development-cost-in-india" },
      { label: "CRM cost", href: "/blog/crm-development-cost-in-india" },
      { label: "ERP cost", href: "/blog/erp-development-cost-in-india" },
      { label: "AI chatbot and agent cost", href: "/blog/ai-chatbot-and-agent-development-cost" },
      { label: "MVP cost", href: "/blog/mvp-development-cost-for-startups" },
      { label: "Developer hiring cost", href: "/blog/cost-of-hiring-a-developer-in-india" },
    ],
  },
];
