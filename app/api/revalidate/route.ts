import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

import { resolveRevalidationPlan, type SanityRevalidatePayload } from "@/lib/sanity/resolve-revalidate-plan";

/**
 * POST /api/revalidate — Sanity webhook (signed with SANITY_REVALIDATE_SECRET).
 * Invalidates the document's cache tags and the affected paths so published
 * content shows without a redeploy. Setup: docs/SETUP.md → "Sanity webhook".
 */
export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET?.trim();
    if (!secret) {
      return NextResponse.json({ message: "Revalidation is not configured" }, { status: 500 });
    }

    const { isValidSignature, body } = await parseBody<SanityRevalidatePayload>(req, secret, true);
    if (!isValidSignature) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    }
    if (!body?._type) {
      return NextResponse.json({ message: "Missing _type in webhook payload" }, { status: 400 });
    }

    const plan = resolveRevalidationPlan(body);
    for (const tag of plan.tags) revalidateTag(tag, "max");
    for (const path of plan.paths) revalidatePath(path);
    if (plan.revalidateLayout) revalidatePath("/", "layout");

    return NextResponse.json({ revalidated: true, type: body._type, ...plan });
  } catch (error) {
    console.error("Revalidation failed:", error);
    return NextResponse.json({ message: "Revalidation failed" }, { status: 500 });
  }
}
