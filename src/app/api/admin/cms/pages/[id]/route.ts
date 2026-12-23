import { NextRequest, NextResponse } from "next/server";
import type { WorkflowStatus } from "@prisma/client";
import { withAdmin } from "@/lib/with-admin";
import { clientErrorMessage, jsonError } from "@/lib/api-response";
import { parseBlocks } from "@/lib/cms/blocks";
import {
  getPageById,
  publishPage,
  transitionPage,
  updatePage,
  briefInputSchema,
  seoInputSchema,
  type UpsertPageInput,
} from "@/lib/cms/pages";
import { logActivity } from "@/lib/activity-log";
import { afterPageChange } from "@/lib/cms/after-page-change";
import { recordPageMove } from "@/lib/redirects";

type Ctx = { params: Promise<{ id: string }> };

export const GET = withAdmin(async (_request: NextRequest, ctx: Ctx) => {
  const { id } = await ctx.params;
  const page = await getPageById(id);
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(page);
});

export const PATCH = withAdmin(async (request: NextRequest, ctx: Ctx) => {
  const { id } = await ctx.params;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return jsonError(400, "Invalid JSON body");

  const before = await getPageById(id);
  if (!before) return jsonError(404, "Not found");
  const wasPublic = before.status === "PUBLISHED";

  if (body.action === "publish" || (body.action === "transition" && body.toStatus)) {
    const page =
      body.action === "publish"
        ? await publishPage(id)
        : await transitionPage(
            id,
            body.toStatus as WorkflowStatus,
            body.comment != null ? String(body.comment) : undefined,
          );
    if (!page) return jsonError(404, "Not found");
    void logActivity({
      entityType: "cms-page",
      entityId: id,
      action: page.status === "PUBLISHED" ? "published" : "updated",
      summary:
        body.action === "publish"
          ? `Published CMS page "${page.title}"`
          : `Transitioned CMS page "${page.title}" to ${page.status}`,
    });
    afterPageChange({
      paths: [page.path],
      type: page.type,
      wasPublic,
      isPublic: page.status === "PUBLISHED",
    });
    return NextResponse.json(page);
  }

  const patch: Partial<UpsertPageInput> = {};
  if (body.title != null) patch.title = String(body.title);
  if (body.slug != null) patch.slug = String(body.slug);
  if (body.type != null) patch.type = body.type as UpsertPageInput["type"];
  if (body.status != null) patch.status = body.status as WorkflowStatus;
  if (body.excerpt !== undefined) {
    patch.excerpt = body.excerpt == null ? null : String(body.excerpt);
  }
  if (body.path != null) patch.path = String(body.path);
  if (body.blocks != null) patch.blocks = parseBlocks(body.blocks);

  try {
    if (body.seo != null) patch.seo = seoInputSchema.parse(body.seo);
    if (body.brief != null) patch.brief = briefInputSchema.parse(body.brief);
    const page = await updatePage(id, patch);
    if (!page) return jsonError(404, "Not found");

    const moved = wasPublic && before.path !== page.path;
    if (moved) await recordPageMove(before.path, page.path);

    void logActivity({
      entityType: "cms-page",
      entityId: id,
      action: "updated",
      summary: moved
        ? `Updated CMS page "${page.title}" (moved ${before.path} → ${page.path}, 301 added)`
        : `Updated CMS page "${page.title}"`,
    });
    afterPageChange({
      paths: [before.path, page.path],
      type: page.type,
      wasPublic,
      isPublic: page.status === "PUBLISHED",
    });
    return NextResponse.json(page);
  } catch (e) {
    return jsonError(400, clientErrorMessage(e, "Failed to update page", "cms-pages"));
  }
});

export const DELETE = withAdmin(async (_request: NextRequest, ctx: Ctx) => {
  const { id } = await ctx.params;
  const { prisma } = await import("@/lib/db");
  const page = await getPageById(id);
  if (!page) return jsonError(404, "Not found");

  await prisma.page.delete({ where: { id } });
  void logActivity({ entityType: "cms-page", entityId: id, action: "deleted", summary: `Deleted CMS page "${page.title}"` });
  afterPageChange({
    paths: [page.path],
    type: page.type,
    wasPublic: page.status === "PUBLISHED",
    isPublic: false,
  });
  return NextResponse.json({ ok: true });
});
