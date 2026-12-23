import { revalidatePath } from "next/cache";
import type { PageType } from "@prisma/client";
import { submitToIndexNow } from "@/lib/indexnow";

/** Hub routes whose entity cards depend on which pages of that type are published. */
const HUB_FOR_TYPE: Partial<Record<PageType, string>> = {
  SERVICE: "/services",
  SOLUTION: "/solutions",
  INDUSTRY: "/industries",
  TECHNOLOGY: "/technologies",
  LOCATION: "/locations",
};

/**
 * Refreshes everything a CMS page change can affect. `wasPublic` / `isPublic` describe the page
 * before and after the change; when either is true the URL is (or was) live, so the discovery
 * files are rebuilt and IndexNow is pinged — including on unpublish/delete so engines drop it.
 */
export function afterPageChange(opts: {
  paths: string[];
  type: PageType;
  wasPublic: boolean;
  isPublic: boolean;
}) {
  revalidatePath("/admin/cms/pages");
  if (!opts.wasPublic && !opts.isPublic) return;
  const paths = Array.from(new Set(opts.paths.filter(Boolean)));
  for (const p of paths) revalidatePath(p);
  const hub = HUB_FOR_TYPE[opts.type];
  if (hub) revalidatePath(hub);
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  revalidatePath("/llms-full.txt");
  // Nav mega-menus list published entity pages.
  revalidatePath("/", "layout");
  void submitToIndexNow(paths);
}
