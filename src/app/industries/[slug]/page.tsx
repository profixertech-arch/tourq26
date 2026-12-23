import type { Metadata } from "next";
import { CmsEntityPage, cmsPageMetadata } from "@/components/cms/CmsEntityPage";

// Safety net: on-demand revalidation covers CMS/site-setting edits, but this bounds
// staleness to a day even if a revalidatePath call is ever missed.
export const revalidate = 86400;

// Required for ISR: without it the route renders on every request. Empty = build each page on first visit.
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return cmsPageMetadata(`/industries/${slug}`);
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  return <CmsEntityPage path={`/industries/${slug}`} />;
}
