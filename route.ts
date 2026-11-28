import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdmin } from "@/lib/admin";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rows = await db.select().from(products).where(eq(products.id, Number(id)));
  if (!rows[0]) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(rows[0]);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const b = await req.json();
  const patch: Record<string, unknown> = {};
  for (const k of ["name","slug","description","fabric","workType","colors","sizes","rating"]) if (b[k] !== undefined) patch[k] = b[k];
  for (const k of ["price","wholesalePrice","stockQty"]) if (b[k] !== undefined) patch[k] = Number(b[k]);
  for (const k of ["featured","inStock"]) if (b[k] !== undefined) patch[k] = !!b[k];
  if (b.categoryId !== undefined) patch.categoryId = b.categoryId ? Number(b.categoryId) : null;
  if (b.images !== undefined) patch.images = b.images;
  if (b.image !== undefined && !b.images) patch.images = [b.image];
  const updated = await db.update(products).set(patch).where(eq(products.id, Number(id))).returning();
  return NextResponse.json(updated[0] || null);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await db.delete(products).where(eq(products.id, Number(id)));
  return NextResponse.json({ ok: true });
}
