import Link from "next/link";
import Link from 'next/link';
import { db } from '../db';
import { products, categories, testimonials } from '../db/schema';
import { desc, eq } from 'drizzle-orm';
import ProductCard from '../components/ProductCard';
import HomeTestimonials from '../components/HomeTestimonials';
import { SHOP, formatPKR } from '../shop';


export const dynamic = "force-dynamic";

async function getData() {
  try {
    const [allProducts, cats, testis] = await Promise.all([
      db.select().from(products).orderBy(desc(products.createdAt)),
      db.select().from(categories),
      db.select().from(testimonials).orderBy(desc(testimonials.createdAt)),
    ]);
    const withCat = allProducts.map((r) => ({
      ...r,
      categorySlug: cats.find((c) => c.id === r.categoryId)?.slug || null,
      categoryName: cats.find((c) => c.id === r.categoryId)?.name || null,
    }));
    return { products: withCat, cats, testis: testis.filter((t) => t.approved).slice(0, 6) };
  } catch {
    return { products: [], cats: [], testis: [] };
  }
}

export default async function Home() {
  const { products: all, testis } = await getData();
  const featured = all.filter((p) => p.featured).slice(0, 8);
  const show = (featured.length ? featured : all).slice(0, 8);

  return (
    <main>
      {/* HERO — visiting card theme */}
      <section className="relative royal-gradient overflow-hidden">
        {/* decorative gold arcs like card */}
        <div className="absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full border-[26px] border-[#d4a94e]/25 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-[340px] h-[340px] rounded-full border-[10px] border-[#d4a94e]/20 pointer-events-none" />
        <div className="absolute -bottom-48 -right-32 w-[520px] h-[520px] rounded-full border-[30px] border-[#d4a94e]/20 pointer-events-none" />
        <div className="absolute inset-0 paisley-bg pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 pt-10 pb-14 lg:pt-16 lg:pb-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 border border-[#d4a94e]/50 rounded-full px-4 py-1.5 text-[12px] tracking-[0.25em] text-[#f3dd9a] bg-white/5">
              <span className="w-2 h-2 rounded-full bg-[#7ee2a0] animate-pulse" />
              BANARAS TOWN • ORANGI TOWN • KARACHI
            </div>
            <h1 className="font-royal font-black leading-[1.02] mt-5 text-[clamp(2.4rem,6vw,4.5rem)]">
              <span className="text-white">Waneeza Noor</span>
              <br />
              <span className="gold-text tracking-[0.18em] text-[clamp(1.4rem,3.5vw,2.6rem)]">✦ BRIDAL ✦</span>
            </h1>
            <div className="flex items-center gap-3 mt-4 max-w-md">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4a94e] to-[#d4a94e]" />
              <span className="text-[#e8c872] text-xl">❧</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4a94e] to-[#d4a94e]" />
            </div>
            <p className="text-[#f3dd9a]/90 text-[16px] sm:text-[18px] mt-4 max-w-xl leading-relaxed font-light">
              {SHOP.tagline}. Premium hand embroidery — dabka, naqshi, kora & tilla — by master karigars.
            </p>
            <p className="font-royal text-[#d4a94e] tracking-[0.35em] text-[13px] mt-3">{SHOP.trade}</p>

            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/shop" className="shimmer-gold text-[#2a0606] font-royal font-bold tracking-widest text-[14px] px-8 py-3.5 rounded-full shadow-[0_10px_40px_rgba(212,169,78,0.4)] hover:scale-105 transition-transform">
                EXPLORE COLLECTION
              </Link>
              <Link href="/custom-order" className="px-8 py-3.5 rounded-full border border-[#d4a94e]/60 text-[#f3dd9a] font-royal tracking-widest text-[14px] hover:bg-[#d4a94e] hover:text-[#2a0606] transition-all">
                CUSTOM EMBROIDERY
              </Link>
            </div>

            {/* contact strip */}
            <div className="grid sm:grid-cols-2 gap-3 mt-8 max-w-xl">
              {[
                { n: "Naeem Ahmed", p: "0321-2468490", wa: "https://wa.me/923212468490" },
                { n: "Arsalan Ahmed", p: "0316-2603035 • 0309-9870013", wa: "https://wa.me/923162603035" },
              ].map((c) => (
                <div key={c.n} className="gold-border rounded-2xl px-4 py-3 bg-white/5 backdrop-blur">
                  <p className="text-white font-semibold text-[15px]">{c.n}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[#e8c872] font-mono text-[14px]">{c.p}</span>
                    <a href={c.wa} target="_blank" className="text-[12px] bg-[#1faa53] text-white px-3 py-1 rounded-full">WhatsApp</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* hero collage */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto w-[440px] h-[560px]">
              <div className="absolute inset-0 rounded-[220px_220px_28px_28px] border-2 border-[#d4a94e]/60 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.5)] ornament-corner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.pexels.com/photos/30167011/pexels-photo-30167011.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" alt="Bridal" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a0606]/60 to-transparent" />
              </div>
              <div className="absolute -left-16 top-16 w-44 rounded-2xl overflow-hidden border-2 border-[#f3dd9a] shadow-2xl rotate-[-6deg] animate-floaty">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.pexels.com/photos/28943531/pexels-photo-28943531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" alt="Saree" className="w-full h-56 object-cover" />
              </div>
              <div className="absolute -right-10 bottom-20 w-44 rounded-2xl overflow-hidden border-2 border-[#f3dd9a] shadow-2xl rotate-[6deg] animate-floaty" style={{ animationDelay: "1.2s" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.pexels.com/photos/5622603/pexels-photo-5622603.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" alt="Party" className="w-full h-56 object-cover" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-5 royal-gradient border border-[#d4a94e] rounded-full px-6 py-2.5 shadow-xl whitespace-nowrap">
                <span className="font-royal text-[#f3dd9a] text-[13px] tracking-[0.25em]">✦ HAND EMBROIDERY SPECIALIST ✦</span>
              </div>
            </div>
          </div>

          {/* mobile hero image */}
          <div className="lg:hidden grid grid-cols-3 gap-2">
            {[
              "https://images.pexels.com/photos/30167011/pexels-photo-30167011.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
              "https://images.pexels.com/photos/28943531/pexels-photo-28943531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
              "https://images.pexels.com/photos/5622603/pexels-photo-5622603.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
            ].map((s) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s} src={s} alt="collection" className="h-52 w-full object-cover rounded-2xl border border-[#d4a94e]/50" />
            ))}
          </div>
        </div>

        {/* stats */}
        <div className="relative border-t border-[#d4a94e]/25 bg-black/25 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              ["15+", "Years of Karigari"],
              ["5000+", "Bridals Delivered"],
              ["120+", "Wholesale Boutiques"],
              ["100%", "Hand Finished"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-royal text-3xl font-black gold-text">{n}</p>
                <p className="text-[#e8c872]/80 text-[12px] tracking-[0.2em] mt-1">{l.toUpperCase()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* categories */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-center">
          <p className="font-royal text-[#8f6a22] tracking-[0.4em] text-[12px]">OUR SPECIALITIES</p>
          <h2 className="font-royal text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-[#4a0a0a] mt-2">Shop by Collection</h2>
          <div className="flex items-center justify-center gap-3 mt-3">
            <span className="h-px w-24 bg-gradient-to-r from-transparent to-[#d4a94e]" />
            <span className="text-[#d4a94e]">❖</span>
            <span className="h-px w-24 bg-gradient-to-l from-transparent to-[#d4a94e]" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {[
            { slug: "bridal", t: "Bridal", d: "Heavy dabka bridal lehenga & maxi", img: "https://images.pexels.com/photos/30167012/pexels-photo-30167012.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" },
            { slug: "saree", t: "Saree", d: "Silk & chiffon hand-border sarees", img: "https://images.pexels.com/photos/35108809/pexels-photo-35108809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" },
            { slug: "party-wear", t: "Party Wear", d: "Elegant 3-piece festive suits", img: "https://images.pexels.com/photos/35902096/pexels-photo-35902096.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" },
            { slug: "hand-embroidery", t: "Hand Embroidery", d: "Finishing service on your fabric", img: "https://images.pexels.com/photos/20610677/pexels-photo-20610677.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" },
          ].map((c) => (
            <Link key={c.slug} href={`/shop?cat=${c.slug}`} className="group relative rounded-[24px] overflow-hidden h-[380px] card-lift border border-[#d4a94e]/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt={c.t} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a0606] via-[#2a0606]/25 to-transparent" />
              <div className="absolute inset-3 rounded-[18px] border border-[#f3dd9a]/40 pointer-events-none" />
              <div className="absolute bottom-0 p-5 w-full">
                <p className="font-royal text-[#f3dd9a] text-xl font-bold">{c.t}</p>
                <p className="text-white/80 text-[13px] mt-1">{c.d}</p>
                <span className="inline-block mt-3 text-[12px] font-bold tracking-widest bg-[#d4a94e] text-[#2a0606] px-4 py-1.5 rounded-full">VIEW ✦</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* featured products */}
      <section className="bg-[#fdf3dd] border-y border-[#d4a94e]/30 py-14 paisley-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-royal text-[#8f6a22] tracking-[0.4em] text-[12px]">HAND-PICKED FOR YOU</p>
              <h2 className="font-royal text-[clamp(1.8rem,4vw,2.6rem)] font-bold text-[#4a0a0a]">Featured Masterpieces</h2>
            </div>
            <Link href="/shop" className="self-start md:self-auto px-6 py-2.5 rounded-full bg-[#4a0a0a] text-[#f3dd9a] text-[13px] font-semibold tracking-widest hover:bg-[#731313]">VIEW ALL →</Link>
          </div>
          {show.length === 0 ? (
            <div className="mt-8 bg-white rounded-3xl border border-dashed border-[#d4a94e] p-10 text-center">
              <p className="font-elegant text-xl text-[#4a0a0a]">Catalogue is being set up...</p>
              <p className="text-sm text-stone-500 mt-2">Admin: open Admin panel → Seed Catalogue button to load products.</p>
              <Link href="/admin" className="inline-block mt-4 bg-[#4a0a0a] text-[#f3dd9a] px-6 py-2 rounded-full text-sm">Open Admin</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8">
              {show.map((p) => (
                <ProductCard key={p.id} p={{ id: p.id, name: p.name, price: p.price, wholesalePrice: p.wholesalePrice, images: (p.images as string[]) || [], categoryName: p.categoryName, categorySlug: p.categorySlug, fabric: p.fabric, workType: p.workType, featured: p.featured }} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* craft / wholesale */}
      <section className="royal-gradient py-16 relative overflow-hidden">
        <div className="absolute inset-0 paisley-bg" />
        <div className="relative max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <div className="grid grid-cols-2 gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.pexels.com/photos/31935139/pexels-photo-31935139.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" alt="karigar" className="rounded-3xl h-72 w-full object-cover border border-[#d4a94e]/50" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.pexels.com/photos/20610677/pexels-photo-20610677.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" alt="embroidery" className="rounded-3xl h-72 w-full object-cover border border-[#d4a94e]/50 mt-8" />
          </div>
          <div>
            <p className="font-royal text-[#d4a94e] tracking-[0.4em] text-[12px]">THE WANEEZA PROMISE</p>
            <h2 className="font-royal text-white text-[clamp(1.8rem,4vw,2.8rem)] font-bold mt-2 leading-tight">Pure Hand Embroidery.<br /><span className="gold-text">Boutique Finishing.</span></h2>
            <p className="text-[#f3dd9a]/85 mt-4 leading-relaxed">Every thread is set by hand in our Banaras Town atelier. We take finishing contracts from boutiques across Karachi — bridal, saree pallu, dupatta jaal, party wear adda-work — at true wholesale rates.</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-6">
              {["Dabka • Naqshi • Kora", "Tilla • Resham • Stones", "Wholesale for Boutiques", "Custom Size & Design"].map((t) => (
                <div key={t} className="flex items-center gap-2 bg-white/5 border border-[#d4a94e]/30 rounded-full px-4 py-2.5 text-[#f3dd9a] text-[14px]">
                  <span className="text-[#d4a94e]">✦</span> {t}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/custom-order" className="bg-[#d4a94e] text-[#2a0606] font-bold text-[14px] px-7 py-3 rounded-full hover:bg-[#f3dd9a]">BOOK FINISHING SLOT</Link>
              <a href="https://wa.me/923099870013?text=Assalam-o-Alaikum! I need WHOLESALE rates for my boutique." target="_blank" className="border border-[#d4a94e] text-[#f3dd9a] px-7 py-3 rounded-full text-[14px] hover:bg-[#d4a94e] hover:text-[#2a0606]">WHOLESALE RATES ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-center">
          <p className="font-royal text-[#8f6a22] tracking-[0.4em] text-[12px]">LOVE FROM OUR BRIDES</p>
          <h2 className="font-royal text-[clamp(1.8rem,4vw,2.6rem)] font-bold text-[#4a0a0a]">Customer Reviews</h2>
        </div>
        <HomeTestimonials initial={testis} />
      </section>

      {/* visit */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="royal-gradient rounded-[28px] overflow-hidden border-2 border-[#d4a94e]/50 grid md:grid-cols-2">
          <div className="p-8 sm:p-10">
            <p className="font-royal text-[#d4a94e] tracking-[0.35em] text-[12px]">VISIT OUR BOUTIQUE</p>
            <h3 className="font-royal text-white text-2xl sm:text-3xl font-bold mt-2">Waneeza Noor Bridal</h3>
            <p className="text-[#f3dd9a]/85 mt-3 leading-relaxed">{SHOP.address}</p>
            <p className="text-[#e8c872]/70 text-[13px] mt-2">{SHOP.hours}</p>
            <div className="mt-5 space-y-2 text-[14px]">
              <p className="text-white">Naeem Ahmed — <a className="text-[#f3dd9a] font-mono" href="tel:03212468490">0321-2468490</a></p>
              <p className="text-white">Arsalan Ahmed — <a className="text-[#f3dd9a] font-mono" href="tel:03162603035">0316-2603035</a> • <a className="text-[#f3dd9a] font-mono" href="tel:03099870013">0309-9870013</a></p>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="https://www.google.com/maps/search/?api=1&query=Jama+Masjid+Banaras+Town+Orangi+Town+Karachi" target="_blank" className="bg-[#d4a94e] text-[#2a0606] font-bold text-[13px] px-6 py-2.5 rounded-full">GET DIRECTIONS ↗</a>
              <Link href="/contact" className="border border-[#d4a94e]/60 text-[#f3dd9a] text-[13px] px-6 py-2.5 rounded-full">SEND MESSAGE</Link>
            </div>
          </div>
          <div className="relative min-h-[280px] bg-[#1a0404]">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Banaras+Town+Orangi+Town+Karachi&output=embed"
              className="absolute inset-0 w-full h-full opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
                       }
