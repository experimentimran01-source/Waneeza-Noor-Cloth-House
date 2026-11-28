import { NextResponse } from "next/server";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { isAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all");
  if (all === "1") {
    if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const rows = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    return NextResponse.json(rows);
  }
  const rows = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
  return NextResponse.json(rows.filter((r) => r.approved));
}

export async function POST(req: Request) {
  const b = await req.json();
  if (!b.name || !b.message) return NextResponse.json({ error: "Name & message required" }, { status: 400 });
  const inserted = await db.insert(testimonials).values({
    name: String(b.name).slice(0, 120),
    location: b.location || null,
    message: String(b.message).slice(0, 2000),
    rating: Number(b.rating) || 5,
    approved: true,
  }).returning();
  return NextResponse.json(inserted[0]);
}

export async function PATCH(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json();
  if (!b.id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const patch: Record<string, unknown> = {};
  if (b.approved !== undefined) patch.approved = !!b.approved;
  if (b.message) patch.message = b.message;
  const updated = await db.update(testimonials).set(patch).where(eq(testimonials.id, Number(b.id))).returning();
  return NextResponse.json(updated[0]);
}
