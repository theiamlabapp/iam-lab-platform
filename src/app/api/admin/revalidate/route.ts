import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import {
  getStaffSessionState,
  hasEditorialClearance,
} from "@/payload/access/serverAuth";

const PUBLIC_PATHS = [
  "/",
  "/for-organisations",
  "/for-professionals",
  "/books",
  "/talent-and-partnerships",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/sitemap.xml",
];

/**
 * POST /api/admin/revalidate
 * Immediately purges Next.js Edge/Data CMS caches across all public routes.
 */
export async function POST(req: Request) {
  const session = await getStaffSessionState(req.headers);
  if (session.status === "db_error") {
    return NextResponse.json(
      { error: session.message, dbInterruption: true },
      { status: 503 }
    );
  }
  if (session.status === "unauthenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasEditorialClearance(session.user)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  revalidateTag("cms-content", { expire: 0 });
  revalidatePath("/", "layout");
  for (const route of PUBLIC_PATHS) {
    revalidatePath(route);
  }

  return NextResponse.json({
    ok: true,
    clearedAt: new Date().toISOString(),
  });
}
