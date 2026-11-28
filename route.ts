import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdmin } from "@/lib/admin";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const b = await req.json();
  const patch: Record<string, unknown> = {};
  if (b.status) patch.status = b.status;
  if (b.advancePaid !== undefined) patch.advancePaid = Number(b.advancePaid);
  if (b.totalAmount !== undefined) patch.totalAmount = Number(b.totalAmount);
  if (b.notes !== undefined) patch.notes = b.notes;
  if (b.deliveryDate !== undefined) patch.deliveryDate = b.deliveryDate;
  const updated = await db.update(orders).set(patch).where(eq(orders.id, Number(id))).returning();
  return NextResponse.json(updated[0]);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  await db.delete(orders).where(eq(orders.id, Number(id)));
  return NextResponse.json({ ok: true });
}
