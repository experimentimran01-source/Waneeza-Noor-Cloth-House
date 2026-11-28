import { NextResponse } from "next/server";
import { db } from "@/db";
import { products, orders, inquiries } from "@/db/schema";
import { isAdmin } from "@/lib/admin";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const [p, o, iq] = await Promise.all([
    db.select().from(products),
    db.select().from(orders),
    db.select().from(inquiries),
  ]);
  const revenue = o.filter((x) => x.status !== "cancelled").reduce((s, x) => s + (x.totalAmount || 0), 0);
  return NextResponse.json({
    products: p.length,
    orders: o.length,
    pending: o.filter((x) => x.status === "pending").length,
    revenue,
    inquiries: iq.filter((x) => x.status === "new").length,
  });
}
