import { NextResponse } from "next/server";
import { db } from "@/db";
import { products, categories } from "@/db/schema";
import { eq, ilike, or, and, desc } from "drizzle-orm";
import { isAdmin, slugify } from "@/lib/admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("search") || "";
  const cat = searchParams.get("cat") || "";
  const featured = searchParams.get("featured") || "";

  const conditions = [];
  if (q) conditions.push(or(ilike(products.name, `%${q}%`), ilike(products.description, `%${q}%`), ilike(products.workType, `%${q}%`)));
  if (featured === "1") conditions.push(eq(products.featured, true));

  let rows = await db.select().from(products).orderBy(desc(products.createdAt));

  // filter by category slug in JS (small dataset, avoids join complexity)
  if (cat) {
    const cats = await db.select().from(categories);
    const match = cats.find((c) => c.slug === cat);
    if (match) rows = rows.filter((r) => r.categoryId === match.id);
    else rows = [];
  }
  if (conditions.length === 1 && !cat) {
    // apply drizzle filter for search/featured properly
    rows = await db.select().from(products).where(conditions[0]).orderBy(desc(products.createdAt));
    if (cat) rows = [];
  } else if (conditions.length > 1) {
    rows = await db.select().from(products).where(and(...conditions)).orderBy(desc(products.createdAt));
    if (cat) {
      const cats = await db.select().from(categories);
      const match = cats.find((c) => c.slug === cat);
      rows = match ? rows.filter((r) => r.categoryId === match.id) : [];
    }
  }

  // attach category slug
  const cats = await db.select().from(categories);
  const withCat = rows.map((r) => ({
    ...r,
    categorySlug: cats.find((c) => c.id === r.categoryId)?.slug || null,
    categoryName: cats.find((c) => c.id === r.categoryId)?.name || null,
  }));
  return NextResponse.json(withCat);
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json();
  if (!b.name || b.price === undefined) return NextResponse.json({ error: "Name & price required" }, { status: 400 });
  const slug = b.slug || `${slugify(b.name)}-${Date.now().toString().slice(-4)}`;
  const inserted = await db.insert(products).values({
    name: b.name,
    slug,
    categoryId: b.categoryId ? Number(b.categoryId) : null,
    description: b.description || null,
    price: Number(b.price) || 0,
    wholesalePrice: Number(b.wholesalePrice) || 0,
    fabric: b.fabric || null,
    workType: b.workType || null,
    colors: b.colors || null,
    sizes: b.sizes || null,
    images: Array.isArray(b.images) ? b.images : b.image ? [b.image] : [],
    featured: !!b.featured,
    inStock: b.inStock !== false,
    stockQty: Number(b.stockQty) || 0,
    rating: Number(b.rating) || 5,
  }).returning();
  return NextResponse.json(inserted[0]);
}
