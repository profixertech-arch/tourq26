import type { EntityKind } from "@prisma/client";
import { prisma, withDbTimeout } from "@/lib/db";
import { slugify } from "@/lib/slug";
import { entityDelegate, type EntityCatalogKind } from "@/lib/entity-catalog";

export type SeedEntity = {
  slug: string;
  name: string;
  summary?: string;
  category?: string;
  parentSlug?: string;
};

export const SEED_SERVICES: SeedEntity[] = [
  { slug: "software-development", name: "Software Development", summary: "End-to-end custom software delivery." },
  { slug: "custom-software-development", name: "Custom Software Development", parentSlug: "software-development" },
  { slug: "product-engineering", name: "Product Engineering" },
  { slug: "ai-development", name: "AI Development", summary: "Production AI systems and integrations." },
  { slug: "ai-consulting", name: "AI Consulting", parentSlug: "ai-development" },
  { slug: "ai-agent-development", name: "AI Agent Development", parentSlug: "ai-development" },
  { slug: "ai-automation", name: "AI Automation", parentSlug: "ai-development" },
  { slug: "saas-development", name: "SaaS Development" },
  { slug: "crm-development", name: "CRM Development" },
  { slug: "erp-development", name: "ERP Development" },
  { slug: "marketplace-development", name: "Marketplace Development" },
  { slug: "mobile-app-development", name: "Mobile App Development" },
  { slug: "web-application-development", name: "Web Application Development" },
  { slug: "cloud-consulting", name: "Cloud Consulting" },
  { slug: "devops", name: "DevOps" },
  { slug: "dedicated-development-team", name: "Dedicated Development Team" },
  { slug: "cto-as-a-service", name: "CTO as a Service" },
  { slug: "maintenance-and-support", name: "Maintenance & Support" },
  { slug: "ui-ux-design", name: "UI/UX Design" },
  { slug: "qa-test-automation", name: "QA & Test Automation" },
  { slug: "api-development", name: "API Development & Integration" },
  { slug: "data-engineering", name: "Data Engineering" },
  { slug: "business-intelligence", name: "Business Intelligence & Analytics" },
  { slug: "cybersecurity-consulting", name: "Cybersecurity Consulting" },
  { slug: "ios-app-development", name: "iOS App Development" },
  { slug: "android-app-development", name: "Android App Development" },
  { slug: "cross-platform-app-development", name: "Cross-Platform App Development" },
  { slug: "pwa-development", name: "Progressive Web App Development" },
  { slug: "ecommerce-development", name: "E-commerce Development" },
  { slug: "headless-cms-development", name: "Headless CMS Development" },
  { slug: "legacy-modernization", name: "Legacy Modernization" },
  { slug: "system-integration", name: "System Integration" },
  { slug: "product-discovery", name: "Product Discovery & Technical Strategy" },
  { slug: "technical-due-diligence", name: "Technical Due Diligence" },
  { slug: "staff-augmentation", name: "Staff Augmentation" },
  { slug: "mvp-development", name: "MVP Development" },
  { slug: "data-migration", name: "Data Migration" },
  { slug: "machine-learning-computer-vision", name: "Machine Learning & Computer Vision" },
  { slug: "dpdp-compliance-services", name: "DPDP Compliance Engineering" },
  { slug: "whatsapp-automation", name: "WhatsApp Automation" },
  { slug: "gst-e-invoicing-integration", name: "GST E-Invoicing Integration" },
  { slug: "ai-app-rescue", name: "AI-Built App Rescue" },
  { slug: "upi-payment-gateway-integration", name: "UPI & Payment Gateway Integration" },
  { slug: "tally-integration", name: "Tally Integration" },
  { slug: "shopify-development", name: "Shopify Development" },
  { slug: "odoo-zoho-customisation", name: "Odoo & Zoho Customisation" },
  { slug: "white-label-development", name: "White-Label Development" },
  { slug: "hire-react-developers", name: "Hire React Developers" },
  { slug: "hire-flutter-developers", name: "Hire Flutter Developers" },
  { slug: "hire-node-js-developers", name: "Hire Node.js Developers" },
  { slug: "hire-python-developers", name: "Hire Python Developers" },
];

export const SEED_SOLUTIONS: SeedEntity[] = [
  { slug: "build-crm", name: "Build CRM" },
  { slug: "build-erp", name: "Build ERP" },
  { slug: "build-marketplace", name: "Build Marketplace" },
  { slug: "build-inventory-software", name: "Build Inventory Software" },
  { slug: "build-pos", name: "Build POS" },
  { slug: "build-hrms", name: "Build HRMS" },
  { slug: "build-lms", name: "Build LMS" },
  { slug: "build-booking-platform", name: "Build Booking Platform" },
  { slug: "build-saas", name: "Build SaaS" },
  { slug: "build-ai-assistant", name: "Build AI Assistant" },
  { slug: "build-ai-chatbot", name: "Build AI Chatbot" },
  { slug: "build-ai-agent", name: "Build AI Agent" },
  { slug: "build-internal-tools", name: "Build Internal Tools" },
  { slug: "build-customer-portal", name: "Build Customer Portal" },
  { slug: "build-field-service-software", name: "Build Field Service Software" },
  { slug: "build-fleet-management-software", name: "Build Fleet Management Software" },
  { slug: "build-tms", name: "Build TMS" },
  { slug: "build-wms", name: "Build WMS" },
  { slug: "build-subscription-billing-platform", name: "Build Subscription Billing Platform" },
  { slug: "build-helpdesk-system", name: "Build Helpdesk System" },
  { slug: "build-ecommerce-platform", name: "Build E-commerce Platform" },
  { slug: "build-telehealth-platform", name: "Build Telehealth Platform" },
  { slug: "build-appointment-scheduling-system", name: "Build Appointment Scheduling System" },
  { slug: "build-document-management-system", name: "Build Document Management System" },
  { slug: "build-workflow-automation-platform", name: "Build Workflow Automation Platform" },
  { slug: "build-bi-dashboards", name: "Build BI Dashboards" },
  { slug: "build-procurement-software", name: "Build Procurement Software" },
  { slug: "build-quality-compliance-software", name: "Build Quality & Compliance Software" },
  { slug: "build-project-management-software", name: "Build Project Management Software" },
  { slug: "build-loyalty-platform", name: "Build Loyalty Platform" },
  { slug: "build-applicant-tracking-system", name: "Build Applicant Tracking System" },
  { slug: "build-mobile-commerce-app", name: "Build Mobile Commerce App" },
  { slug: "build-support-ai-copilot", name: "Build Support AI Copilot" },
  { slug: "build-whatsapp-chatbot", name: "Build WhatsApp Chatbot" },
  { slug: "build-billing-gst-software", name: "Build Billing & GST Software" },
  { slug: "build-dealer-distributor-management", name: "Build Dealer & Distributor Management" },
  { slug: "build-clinic-management-software", name: "Build Clinic Management Software" },
  { slug: "build-school-management-system", name: "Build School Management System" },
  { slug: "build-restaurant-management-software", name: "Build Restaurant Management Software" },
  { slug: "build-real-estate-crm", name: "Build Real Estate CRM" },
  { slug: "build-field-sales-app", name: "Build Field Sales App" },
  { slug: "build-loan-management-system", name: "Build Loan Management System" },
  { slug: "build-food-delivery-app", name: "Build Food Delivery App" },
];

export const SEED_INDUSTRIES: SeedEntity[] = [
  { slug: "healthcare", name: "Healthcare" },
  { slug: "fintech", name: "Fintech" },
  { slug: "retail", name: "Retail" },
  { slug: "manufacturing", name: "Manufacturing" },
  { slug: "logistics", name: "Logistics" },
  { slug: "construction", name: "Construction" },
  { slug: "education", name: "Education" },
  { slug: "insurance", name: "Insurance" },
  { slug: "real-estate", name: "Real Estate" },
  { slug: "travel", name: "Travel" },
  { slug: "hospitality", name: "Hospitality" },
  { slug: "automotive", name: "Automotive" },
  { slug: "ecommerce-d2c", name: "E-commerce & D2C" },
  { slug: "banking", name: "Banking" },
  { slug: "wealth-management", name: "Wealth & Asset Management" },
  { slug: "pharma-life-sciences", name: "Pharma & Life Sciences" },
  { slug: "food-and-beverage", name: "Food & Beverage" },
  { slug: "energy-utilities", name: "Energy & Utilities" },
  { slug: "agriculture", name: "Agriculture" },
  { slug: "telecom", name: "Telecom" },
  { slug: "media-entertainment", name: "Media & Entertainment" },
  { slug: "nonprofit", name: "Nonprofit & NGOs" },
  { slug: "government", name: "Government & Public Sector" },
  { slug: "legal", name: "Legal Services" },
  { slug: "professional-services", name: "Professional Services" },
  { slug: "staffing-recruitment", name: "Staffing & Recruitment" },
  { slug: "aviation", name: "Aviation & Airlines" },
  { slug: "maritime-shipping", name: "Maritime & Shipping" },
  { slug: "sports-fitness", name: "Sports & Fitness" },
  { slug: "gaming", name: "Gaming" },
  { slug: "events-ticketing", name: "Events & Ticketing" },
  { slug: "proptech-facilities", name: "Proptech & Facilities Management" },
];

export const SEED_LOCATIONS: SeedEntity[] = [
  {
    slug: "software-development-company-india",
    name: "India",
    summary: "Software development delivered from India, for Indian businesses.",
  },
  {
    slug: "software-development-company-ahmedabad",
    name: "Ahmedabad",
    summary: "Software development for Ahmedabad and Gujarat-based businesses.",
  },
  {
    slug: "software-development-company-pune",
    name: "Pune",
    summary: "Software development for Pune's IT, manufacturing and automotive businesses.",
  },
  {
    slug: "software-development-company-bengaluru",
    name: "Bengaluru",
    summary: "Software development for Bengaluru startups, SaaS companies and product teams.",
  },
  {
    slug: "software-development-company-hyderabad",
    name: "Hyderabad",
    summary: "Software development for Hyderabad's IT services, life sciences and enterprise teams.",
  },
  {
    slug: "software-development-company-delhi-ncr",
    name: "Delhi NCR",
    summary: "Software development for Delhi, Gurugram and Noida businesses.",
  },
  {
    slug: "software-development-company-surat",
    name: "Surat",
    summary: "Software development for Surat's textile, diamond and trading businesses.",
  },
  { slug: "software-development-company-mumbai", name: "Mumbai" },
  { slug: "software-development-company-thane", name: "Thane" },
  { slug: "software-development-company-navi-mumbai", name: "Navi Mumbai" },
  { slug: "software-development-company-mira-road", name: "Mira Road" },
  { slug: "software-development-company-chennai", name: "Chennai" },
  { slug: "software-development-company-kolkata", name: "Kolkata" },
  { slug: "software-development-company-jaipur", name: "Jaipur" },
  { slug: "software-development-company-indore", name: "Indore" },
];

export const SEED_TECHNOLOGIES: SeedEntity[] = [
  { slug: "react", name: "React", category: "Frontend" },
  { slug: "next-js", name: "Next.js", category: "Frontend" },
  { slug: "node-js", name: "Node.js", category: "Backend" },
  { slug: "nestjs", name: "NestJS", category: "Backend" },
  { slug: "python", name: "Python", category: "Backend" },
  { slug: "java", name: "Java", category: "Backend" },
  { slug: "dot-net", name: ".NET", category: "Backend" },
  { slug: "go", name: "Go", category: "Backend" },
  { slug: "flutter", name: "Flutter", category: "Mobile" },
  { slug: "react-native", name: "React Native", category: "Mobile" },
  { slug: "aws", name: "AWS", category: "Cloud" },
  { slug: "azure", name: "Azure", category: "Cloud" },
  { slug: "docker", name: "Docker", category: "DevOps" },
  { slug: "kubernetes", name: "Kubernetes", category: "DevOps" },
  { slug: "mongodb", name: "MongoDB", category: "Data" },
  { slug: "postgresql", name: "PostgreSQL", category: "Data" },
  { slug: "openai", name: "OpenAI", category: "AI" },
  { slug: "claude", name: "Claude", category: "AI" },
  { slug: "gemini", name: "Gemini", category: "AI" },
  { slug: "langchain", name: "LangChain", category: "AI" },
  { slug: "langgraph", name: "LangGraph", category: "AI" },
  { slug: "mcp", name: "MCP", category: "AI" },
];

export async function listEntities(kind: EntityKind) {
  switch (kind) {
    case "SERVICE":
      return withDbTimeout(prisma.service.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }));
    case "SOLUTION":
      return withDbTimeout(prisma.solution.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }));
    case "INDUSTRY":
      return withDbTimeout(prisma.industry.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }));
    case "TECHNOLOGY":
      return withDbTimeout(prisma.technology.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }));
    case "LOCATION":
      return withDbTimeout(prisma.location.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }));
    default:
      return [];
  }
}

type EntityDelegate = {
  create: (args: { data: Record<string, unknown> }) => Promise<unknown>;
  update: (args: { where: { id: string }; data: Record<string, unknown> }) => Promise<unknown>;
  delete: (args: { where: { id: string } }) => Promise<unknown>;
};

export type EntityInput = {
  name: string;
  slug?: string;
  summary?: string | null;
  description?: string | null;
  icon?: string | null;
  category?: string | null;
  sortOrder?: number;
};

export async function createEntity(
  kind: EntityCatalogKind,
  input: EntityInput,
) {
  const slug = slugify(input.slug?.trim() || input.name);
  if (!slug) throw new Error("Name or slug is required");
  return entityDelegate<EntityDelegate>(kind).create({
    data: {
      slug,
      name: input.name.trim(),
      summary: input.summary?.trim() || null,
      description: input.description?.trim() || null,
      icon: input.icon?.trim() || null,
      category: input.category?.trim() || null,
      sortOrder: input.sortOrder ?? 0,
    },
  });
}

export async function updateEntity(
  kind: EntityCatalogKind,
  id: string,
  input: Partial<EntityInput>,
) {
  const data: Record<string, unknown> = {};
  if (input.name !== undefined) data.name = input.name.trim();
  if (input.slug !== undefined) data.slug = slugify(input.slug);
  if (input.summary !== undefined) data.summary = input.summary?.trim() || null;
  if (input.description !== undefined) data.description = input.description?.trim() || null;
  if (input.icon !== undefined) data.icon = input.icon?.trim() || null;
  if (input.category !== undefined) data.category = input.category?.trim() || null;
  if (input.sortOrder !== undefined) data.sortOrder = input.sortOrder;
  return entityDelegate<EntityDelegate>(kind).update({ where: { id }, data });
}

export async function deleteEntity(
  kind: EntityCatalogKind,
  id: string,
) {
  return entityDelegate<EntityDelegate>(kind).delete({ where: { id } });
}

export async function seedCmsEntities() {
  const serviceIds = new Map<string, string>();

  let order = 0;
  for (const s of SEED_SERVICES) {
    const row = await prisma.service.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug,
        name: s.name,
        summary: s.summary ?? null,
        sortOrder: order++,
      },
      update: {
        name: s.name,
        summary: s.summary ?? null,
      },
    });
    serviceIds.set(s.slug, row.id);
  }

  for (const s of SEED_SERVICES) {
    if (!s.parentSlug) continue;
    const parentId = serviceIds.get(s.parentSlug);
    const id = serviceIds.get(s.slug);
    if (parentId && id) {
      await prisma.service.update({ where: { id }, data: { parentId } });
    }
  }

  order = 0;
  for (const s of SEED_SOLUTIONS) {
    await prisma.solution.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug,
        name: s.name,
        summary: s.summary ?? null,
        sortOrder: order++,
      },
      update: { name: s.name, summary: s.summary ?? null },
    });
  }

  order = 0;
  for (const s of SEED_INDUSTRIES) {
    await prisma.industry.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug,
        name: s.name,
        summary: s.summary ?? null,
        sortOrder: order++,
      },
      update: { name: s.name, summary: s.summary ?? null },
    });
  }

  order = 0;
  for (const s of SEED_TECHNOLOGIES) {
    await prisma.technology.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug,
        name: s.name,
        summary: s.summary ?? null,
        category: s.category ?? null,
        sortOrder: order++,
      },
      update: {
        name: s.name,
        summary: s.summary ?? null,
        category: s.category ?? null,
      },
    });
  }

  order = 0;
  for (const s of SEED_LOCATIONS) {
    await prisma.location.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug,
        name: s.name,
        summary: s.summary ?? null,
        sortOrder: order++,
      },
      update: { name: s.name, summary: s.summary ?? null },
    });
  }

  return {
    services: SEED_SERVICES.length,
    solutions: SEED_SOLUTIONS.length,
    industries: SEED_INDUSTRIES.length,
    technologies: SEED_TECHNOLOGIES.length,
    locations: SEED_LOCATIONS.length,
  };
}

export async function ensureEntityPage(kind: EntityCatalogKind, slug: string) {
  const normalized = slugify(slug);
  let entity:
    | { id: string; name: string; summary: string | null; pageId: string | null }
    | null = null;

  if (kind === "SERVICE") {
    entity = await prisma.service.findUnique({ where: { slug: normalized } });
  } else if (kind === "SOLUTION") {
    entity = await prisma.solution.findUnique({ where: { slug: normalized } });
  } else if (kind === "INDUSTRY") {
    entity = await prisma.industry.findUnique({ where: { slug: normalized } });
  } else if (kind === "LOCATION") {
    entity = await prisma.location.findUnique({ where: { slug: normalized } });
  } else {
    entity = await prisma.technology.findUnique({ where: { slug: normalized } });
  }

  if (!entity) return null;
  if (entity.pageId) {
    return prisma.page.findUnique({
      where: { id: entity.pageId },
      include: { seo: true },
    });
  }

  const [{ createPage }, { pathFor }] = await Promise.all([
    import("@/lib/cms/pages"),
    import("@/lib/cms/paths"),
  ]);
  const pageType =
    kind === "SERVICE"
      ? "SERVICE"
      : kind === "SOLUTION"
        ? "SOLUTION"
        : kind === "INDUSTRY"
          ? "INDUSTRY"
          : kind === "LOCATION"
            ? "LOCATION"
            : "TECHNOLOGY";

  const page = await createPage({
    title: entity.name,
    slug: normalized,
    type: pageType,
    status: "DRAFT",
    path: pathFor(pageType, normalized),
    excerpt: entity.summary,
    primaryEntityKind: kind,
    primaryEntityId: entity.id,
    blocks: [
      {
        type: "hero",
        id: `blk_hero_${normalized}`,
        eyebrow: kind,
        heading: entity.name,
        subheading: entity.summary ?? undefined,
        primaryCtaLabel: "Book a consultation",
        primaryCtaHref: "/contact",
      },
      {
        type: "cta",
        id: `blk_cta_${normalized}`,
        heading: `Talk to Torq Studio about ${entity.name}`,
        primaryCtaLabel: "Contact us",
        primaryCtaHref: "/contact",
        dark: true,
      },
    ],
    seo: {
      metaTitle: `${entity.name} | Torq Studio`,
      metaDescription: entity.summary,
      focusKeyword: entity.name.toLowerCase(),
    },
    brief: {
      targetKeyword: entity.name.toLowerCase(),
      searchIntent: "COMMERCIAL",
      buyerStage: "CONSIDERATION",
    },
  });

  if (kind === "SERVICE") {
    await prisma.service.update({ where: { id: entity.id }, data: { pageId: page.id } });
  } else if (kind === "SOLUTION") {
    await prisma.solution.update({ where: { id: entity.id }, data: { pageId: page.id } });
  } else if (kind === "INDUSTRY") {
    await prisma.industry.update({ where: { id: entity.id }, data: { pageId: page.id } });
  } else if (kind === "LOCATION") {
    await prisma.location.update({ where: { id: entity.id }, data: { pageId: page.id } });
  } else {
    await prisma.technology.update({ where: { id: entity.id }, data: { pageId: page.id } });
  }


  return page;
}
