import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { isAdmin } from "@/lib/admin";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const rows = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const b = await req.json();
  if (!b.name || !b.phone || !b.message) return NextResponse.json({ error: "Name, phone & message required" }, { status: 400 });
  const inserted = await db.insert(inquiries).values({
    name: String(b.name).slice(0, 120),
    phone: String(b.phone).slice(0, 32),
    service: b.service || null,
    message: String(b.message).slice(0, 2000),
  }).returning();
  return NextResponse.json(inserted[0]);
}

export async function PATCH(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json();
  if (!b.id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const updated = await db.update(inquiries).set({ status: b.status || "replied" }).where(eq(inquiries.id, Number(b.id))).returning();
  return NextResponse.json(updated[0]);
}
