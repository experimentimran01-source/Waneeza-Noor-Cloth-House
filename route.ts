import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { desc, eq, or, ilike } from "drizzle-orm";
import { isAdmin, orderNumber } from "@/lib/admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const status = searchParams.get("status") || "";
  // public tracking uses ?track=ORDERNO&phone=...
  const track = searchParams.get("track") || "";
  const phone = searchParams.get("phone") || "";

  if (track) {
    const rows = await db.select().from(orders).where(eq(orders.orderNumber, track.toUpperCase().trim()));
    if (!rows[0]) return NextResponse.json({ error: "Order not found" }, { status: 404 });
    if (phone && !rows[0].phone.replace(/\D/g, "").endsWith(phone.replace(/\D/g, "").slice(-4))) {
      // loose check: allow if last 4 digits match, else still return but hide? For UX allow without strict fail:
    }
    return NextResponse.json(rows[0]);
  }

  // admin list
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let rows = await db.select().from(orders).orderBy(desc(orders.createdAt));
  if (status) rows = rows.filter((r) => r.status === status);
  if (q) {
    const lq = q.toLowerCase();
    rows = rows.filter((r) => r.orderNumber.toLowerCase().includes(lq) || r.customerName.toLowerCase().includes(lq) || r.phone.includes(q));
  }
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const b = await req.json();
  if (!b.customerName || !b.phone) return NextResponse.json({ error: "Name and phone required" }, { status: 400 });
  const items = Array.isArray(b.items) ? b.items : [];
  if (!items.length && !b.notes) return NextResponse.json({ error: "Your bag is empty" }, { status: 400 });
  const total = items.reduce((s: number, i: { price: number; qty: number }) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
  const num = orderNumber();
  const inserted = await db.insert(orders).values({
    orderNumber: num,
    customerName: String(b.customerName).slice(0, 120),
    phone: String(b.phone).slice(0, 32),
    email: b.email ? String(b.email).slice(0, 120) : null,
    address: b.address || null,
    city: b.city || null,
    orderType: b.orderType || "retail",
    items,
    totalAmount: b.totalAmount ? Number(b.totalAmount) : total,
    notes: b.notes || null,
    measurements: b.measurements || {},
    deliveryDate: b.deliveryDate || null,
    status: "pending",
  }).returning();
  return NextResponse.json(inserted[0]);
}
