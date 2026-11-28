import { NextResponse } from "next/server";
import { db } from "@/db";
import { categories, products, testimonials } from "@/db/schema";
import { slugify } from "@/lib/admin";

const IMG = {
  bridalRed: "https://images.pexels.com/photos/30167011/pexels-photo-30167011.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  bridalPortrait: "https://images.pexels.com/photos/30167019/pexels-photo-30167019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  bridalLux: "https://images.pexels.com/photos/30167012/pexels-photo-30167012.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  bridalLehenga: "https://images.pexels.com/photos/12959396/pexels-photo-12959396.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  bridalSari: "https://images.pexels.com/photos/8092544/pexels-photo-8092544.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  bridalMaroon: "https://images.pexels.com/photos/11726054/pexels-photo-11726054.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  sareePink: "https://images.pexels.com/photos/35108809/pexels-photo-35108809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  sareeRed: "https://images.pexels.com/photos/28943531/pexels-photo-28943531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  sareeBlue: "https://images.pexels.com/photos/38966383/pexels-photo-38966383.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  sareeGreen: "https://images.pexels.com/photos/30004227/pexels-photo-30004227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  partyGold: "https://images.pexels.com/photos/5622603/pexels-photo-5622603.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  partyGreen: "https://images.pexels.com/photos/35902099/pexels-photo-35902099.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  partyCream: "https://images.pexels.com/photos/36090349/pexels-photo-36090349.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  partyWhite: "https://images.pexels.com/photos/20516285/pexels-photo-20516285.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  partyTeal: "https://images.pexels.com/photos/35902096/pexels-photo-35902096.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  partyLahore: "https://images.pexels.com/photos/36104902/pexels-photo-36104902.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  embroidery: "https://images.pexels.com/photos/20610677/pexels-photo-20610677.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  artisan: "https://images.pexels.com/photos/31935139/pexels-photo-31935139.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  brideClose: "https://images.pexels.com/photos/8497817/pexels-photo-8497817.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
};

export async function POST() {
  const existing = await db.select().from(products);
  if (existing.length > 3) return NextResponse.json({ ok: true, skipped: true, count: existing.length });

  const catDefs = [
    { name: "Bridal", slug: "bridal", description: "Heavy hand-embroidered bridal lehenga, maxi & gharara — dabka, naqshi, kora finishing.", image: IMG.bridalRed },
    { name: "Saree", slug: "saree", description: "Silk, chiffon & net sarees with hand embroidery borders and pallu.", image: IMG.sareeRed },
    { name: "Party Wear", slug: "party-wear", description: "Elegant 3-piece party wear with tilla, sequence & thread embroidery.", image: IMG.partyGold },
    { name: "Hand Embroidery", slug: "hand-embroidery", description: "Embroidery finishing service — bring your stitched suit, we do the hand work.", image: IMG.embroidery },
  ];
  const catRows: Record<string, number> = {};
  for (const c of catDefs) {
    try {
      const ins = await db.insert(categories).values(c).returning();
      catRows[c.slug] = ins[0].id;
    } catch {
      const all = await db.select().from(categories);
      const found = all.find((x) => x.slug === c.slug);
      if (found) catRows[c.slug] = found.id;
    }
  }

  const items = [
    { name: "Noor Jahan Bridal Lehenga — Deep Red & Gold Dabka", cat: "bridal", price: 185000, wholesalePrice: 145000, fabric: "Raw Silk + Net Dupatta", workType: "Dabka, Naqshi, Kora, Resham — Full Hand Embroidery", colors: "Deep Red, Maroon, Gold", sizes: "S, M, L, Custom", images: [IMG.bridalRed, IMG.bridalLux], featured: true, description: "Signature Waneeza Noor bridal. Heavy hand-embroidery front, back & sleeves with full jaal dupatta. Finishing done in-house at Banaras Town workshop. Wholesale available for boutiques." },
    { name: "Shahi Maroon Bridal with Kundan Jaal", cat: "bridal", price: 165000, wholesalePrice: 128000, fabric: "Velvet + Organza Dupatta", workType: "Kora Dabka, Stones, Tilla", colors: "Maroon, Wine", sizes: "S, M, L, Custom", images: [IMG.bridalMaroon], featured: true, description: "Royal maroon velvet bridal with all-over hand jaal, perfect for baraat. Includes stitched lehenga, choli & 3-yard dupatta." },
    { name: "Gulnaar Bridal Lehenga — Classic Red", cat: "bridal", price: 145000, wholesalePrice: 115000, fabric: "Chiffon + Raw Silk", workType: "Hand Embroidery, Sequence, Naqshi", colors: "Classic Red, Gold", sizes: "S, M, L", images: [IMG.bridalLehenga], featured: true, description: "Traditional red bridal with intricate gold hand work, light-weight for comfortable wear, premium finishing." },
    { name: "Meherbano Bridal Saree — Red Gold", cat: "bridal", price: 95000, wholesalePrice: 72000, fabric: "Net + Silk Border", workType: "Full Hand Embroidery Pallu & Border", colors: "Red, Gold", sizes: "Free Size + Blouse Custom", images: [IMG.bridalSari], featured: false, description: "Bridal saree with heavy hand-embroidered pallu, blouse with full sleeves work. Ideal for Walima." },
    { name: "Sheesh Mahal Bridal Portrait Lehenga", cat: "bridal", price: 210000, wholesalePrice: 170000, fabric: "Raw Silk + Katan Dupatta", workType: "Extreme Heavy Dabka + Resham", colors: "Red, Rust, Gold", sizes: "Custom Only", images: [IMG.bridalPortrait, IMG.bridalLux], featured: true, description: "Our most luxurious piece — 6-month hand work, double dupatta, premium box packing. Made to order." },
    { name: "Gulbahar Pink Silk Saree — Hand Border", cat: "saree", price: 28500, wholesalePrice: 19500, fabric: "Pure Silk", workType: "Hand Embroidery Border, Tilla", colors: "Pink, Peach, Gold", sizes: "Free + Unstitched Blouse", images: [IMG.sareePink], featured: true, description: "Elegant pink silk saree with delicate hand-embroidered border — perfect for nikkah & festive wear." },
    { name: "Surkh Silk Saree — Bridal Red", cat: "saree", price: 32000, wholesalePrice: 22000, fabric: "Chiffon Silk", workType: "Kora, Dabka Border + Booti Spray", colors: "Red, Maroon", sizes: "Free + Blouse", images: [IMG.sareeRed], featured: true, description: "Vibrant red saree with traditional jewellery-friendly hand work. Boutique finishing." },
    { name: "Neelam Blue Formal Saree", cat: "saree", price: 24500, wholesalePrice: 16500, fabric: "Chiffon", workType: "Thread + Sequence Hand Finish", colors: "Royal Blue, Silver", sizes: "Free + Blouse", images: [IMG.sareeBlue], featured: false, description: "Sophisticated blue saree for receptions & formal dinners, light hand work." },
    { name: "Sabz Bahar Festive Saree", cat: "saree", price: 19800, wholesalePrice: 13500, fabric: "Cotton Silk", workType: "Resham Hand Embroidery", colors: "Green, Mustard", sizes: "Free + Blouse", images: [IMG.sareeGreen], featured: false, description: "Fresh festive saree with resham hand embroidery — comfortable for day events." },
    { name: "Zarnigar Gold Party Maxi", cat: "party-wear", price: 38500, wholesalePrice: 26000, fabric: "Net + Raw Silk Slip", workType: "Tilla + Sequence Hand Work", colors: "Gold, Champagne", sizes: "S, M, L", images: [IMG.partyGold], featured: true, description: "Radiant gold party maxi with full hand spray & heavy border — showstopper for walima & parties." },
    { name: "Zamurd Green Chiffon 3-Piece", cat: "party-wear", price: 22500, wholesalePrice: 15500, fabric: "Chiffon + Malai Trouser", workType: "Thread Embroidery + Hand Finish", colors: "Emerald Green", sizes: "S, M, L, XL", images: [IMG.partyGreen], featured: false, description: "Elegant eastern 3-piece with intricate embroidery neckline & chiffon dupatta." },
    { name: "Mahjabeen Cream Party Wear", cat: "party-wear", price: 24800, wholesalePrice: 17000, fabric: "Organza + Silk", workType: "Naqshi + Pearl Hand Touch", colors: "Cream, Ivory, Gold", sizes: "S, M, L", images: [IMG.partyCream], featured: false, description: "Soft cream organza suit with pearl & naqshi hand detailing — nikkah favourite." },
    { name: "Noor White Luxury Pret", cat: "party-wear", price: 19500, wholesalePrice: 13000, fabric: "Lawn Silk + Net Dupatta", workType: "Chikankari + Hand Finish", colors: "White, Off-White", sizes: "S, M, L, XL", images: [IMG.partyWhite], featured: false, description: "Graceful white eastern dress with cultural elegance, premium stitching & hand finishing." },
    { name: "Ferozi Teal Embroidered Suit", cat: "party-wear", price: 26800, wholesalePrice: 18200, fabric: "Chiffon", workType: "Full Front Hand Embroidery", colors: "Teal, Ferozi", sizes: "S, M, L", images: [IMG.partyTeal, IMG.partyLahore], featured: true, description: "Vibrant teal suit with dense hand embroidery — bestseller for Eid & festive season." },
    { name: "Custom Hand Embroidery Finishing — Bridal Suit", cat: "hand-embroidery", price: 15000, wholesalePrice: 9500, fabric: "Customer Fabric", workType: "Dabka, Kora, Naqshi — As Per Design", colors: "As per choice", sizes: "Custom", images: [IMG.embroidery, IMG.artisan], featured: true, description: "Bring your stitched / unstitched suit — we do professional hand embroidery finishing. Bridal, saree pallu, dupatta borders. Rate depends on design. Visit shop or WhatsApp design photo." },
    { name: "Bridal Dupatta Hand Jaal — Made to Order", cat: "hand-embroidery", price: 25000, wholesalePrice: 17000, fabric: "Net / Organza", workType: "Full Jaal Hand Work", colors: "Red, Maroon, Gold", sizes: "2.75 - 3 yards", images: [IMG.artisan], featured: false, description: "Heavy bridal dupatta jaal on your fabric or ours. 15-30 days making time." },
  ];

  for (const it of items) {
    await db.insert(products).values({
      name: it.name,
      slug: slugify(it.name) + "-" + Math.floor(Math.random() * 9000 + 1000),
      categoryId: catRows[it.cat] || null,
      description: it.description,
      price: it.price,
      wholesalePrice: it.wholesalePrice,
      fabric: it.fabric,
      workType: it.workType,
      colors: it.colors,
      sizes: it.sizes,
      images: it.images,
      featured: it.featured,
      inStock: true,
      stockQty: 15,
      rating: 5,
    });
  }

  const testis = [
    { name: "Sana K.", location: "Orangi Town, Karachi", message: "Meri baraat ka lehenga Waneeza Noor se banwaya — hand embroidery itni nafees ke sab poochte reh gaye kahan se liya. Finishing 10/10!", rating: 5 },
    { name: "Farah Ahmed", location: "Banaras, Karachi", message: "Wholesale rate par 12 party suits liye apne boutique ke liye. Quality aur finishing dono zabardast. Naeem bhai ne time par ready karke diye.", rating: 5 },
    { name: "Hina & Family", location: "Nazimabad, Karachi", message: "Ammi ki saree ka pallu aur border ka hand work karwaya. Bilkul boutique style. Price bhi munasib. Highly recommended.", rating: 5 },
  ];
  for (const t of testis) {
    try { await db.insert(testimonials).values({ ...t, approved: true }); } catch {}
  }

  return NextResponse.json({ ok: true, seeded: items.length });
}

export async function GET() {
  const rows = await db.select().from(products);
  return NextResponse.json({ count: rows.length });
}
