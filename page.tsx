"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard, { P } from "@/components/ProductCard";
import { formatPKR } from "@/lib/shop";

type Cat = { id: number; name: string; slug: string };

function ShopInner() {
  const sp = useSearchParams();
  const initialCat = sp.get("cat") || "";
  const [items, setItems] = useState<P[]>([]);
  const [cats, setCats] = useState<Cat[]>([]);
  const [cat, setCat] = useState(initialCat);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("new");
  const [type, setType] = useState<"retail" | "wholesale">("retail");
  const [loading, setLoading] = useState(true);

  useEffect(() => { setCat(sp.get("cat") || ""); }, [sp]);

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then(setCats).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = `/api/products?cat=${encodeURIComponent(cat)}&search=${encodeURIComponent(q)}`;
    fetch(url).then((r) => r.json()).then((d) => setItems(Array.isArray(d) ? d : [])).finally(() => setLoading(false));
  }, [cat, q]);

  const sorted = useMemo(() => {
    const arr = [...items];
    if (sort === "low") arr.sort((a, b) => (type === "wholesale" ? (a.wholesalePrice || a.price) - (b.wholesalePrice || b.price) : a.price - b.price));
    if (sort === "high") arr.sort((a, b) => (type === "wholesale" ? (b.wholesalePrice || b.price) - (a.wholesalePrice || a.price) : b.price - a.price));
    return arr;
  }, [items, sort, type]);

  const display = sorted.map((p) => ({
    ...p,
    price: type === "wholesale" && p.wholesalePrice ? p.wholesalePrice : p.price,
  }));

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* header */}
      <div className="royal-gradient rounded-[26px] p-7 sm:p-10 border border-[#d4a94e]/40 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full border-[18px] border-[#d4a94e]/20" />
        <p className="font-royal text-[#d4a94e] tracking-[0.4em] text-[12px]">WANEEZA NOOR BRIDAL</p>
        <h1 className="font-royal text-white text-[clamp(1.8rem,4vw,2.8rem)] font-bold mt-1">The Collection</h1>
        <p className="text-[#f3dd9a]/80 text-[15px] mt-2 max-w-xl">Bridal • Saree • Party Wear • Hand Embroidery — toggle wholesale to see boutique rates.</p>
        <div className="flex flex-wrap gap-3 mt-5">
          <div className="flex bg-black/30 border border-[#d4a94e]/40 rounded-full p-1">
            {(["retail", "wholesale"] as const).map((t) => (
              <button key={t} onClick={() => setType(t)} className={`px-5 py-2 rounded-full text-[13px] font-bold tracking-widest ${type === t ? "bg-[#d4a94e] text-[#2a0606]" : "text-[#f3dd9a]"}`}>
                {t.toUpperCase()}
              </button>
            ))}
          </div>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search lehenga, saree, dabka..." className="flex-1 min-w-[200px] rounded-full bg-white/10 border border-[#d4a94e]/40 px-5 py-2.5 text-sm text-white placeholder:text-[#e8c872]/60" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full bg-white/10 border border-[#d4a94e]/40 px-4 py-2.5 text-sm text-white">
            <option value="new" className="text-black">Newest</option>
            <option value="low" className="text-black">Price: Low → High</option>
            <option value="high" className="text-black">Price: High → Low</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <button onClick={() => setCat("")} className={`px-4 py-1.5 rounded-full text-[13px] border ${cat === "" ? "bg-[#f3dd9a] text-[#2a0606] font-bold border-[#f3dd9a]" : "border-[#d4a94e]/40 text-[#f3dd9a]"}`}>All</button>
          {cats.map((c) => (
            <button key={c.slug} onClick={() => setCat(c.slug)} className={`px-4 py-1.5 rounded-full text-[13px] border ${cat === c.slug ? "bg-[#f3dd9a] text-[#2a0606] font-bold border-[#f3dd9a]" : "border-[#d4a94e]/40 text-[#f3dd9a]"}`}>{c.name}</button>
          ))}
        </div>
      </div>

      {type === "wholesale" && (
        <div className="mt-4 bg-[#fdf3dd] border border-[#d4a94e] rounded-2xl px-5 py-3 text-[14px] text-[#4a0a0a] flex flex-wrap items-center justify-between gap-2">
          <span>✦ Wholesale mode — boutique rates shown. Minimum order 5 pieces for wholesale. Confirm on WhatsApp:</span>
          <a href="https://wa.me/923099870013?text=Assalam-o-Alaikum! I need wholesale catalogue." target="_blank" className="bg-[#1faa53] text-white px-4 py-1.5 rounded-full text-[13px] font-semibold">Get Wholesale Catalogue ↗</a>
        </div>
      )}

      <p className="mt-6 text-[14px] text-stone-600">{loading ? "Loading..." : `${display.length} designs found ${cat ? `in ${cat}` : ""}`}</p>

      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="rounded-[22px] bg-white border border-[#e8c872]/40 overflow-hidden animate-pulse">
              <div className="aspect-[3/4] bg-[#f8e6c2]" />
              <div className="p-4 space-y-2"><div className="h-4 bg-stone-200 rounded" /><div className="h-4 w-1/2 bg-stone-200 rounded" /></div>
            </div>
          ))}
        </div>
      ) : display.length === 0 ? (
        <div className="mt-6 bg-white rounded-3xl border border-dashed border-[#d4a94e] p-12 text-center">
          <p className="font-elegant text-2xl text-[#4a0a0a]">No designs found</p>
          <p className="text-sm text-stone-500 mt-2">Try another search — or order custom on WhatsApp and we will make it for you.</p>
          <a href="https://wa.me/923212468490" target="_blank" className="inline-block mt-4 bg-[#4a0a0a] text-[#f3dd9a] px-6 py-2.5 rounded-full text-sm">Ask on WhatsApp</a>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-4">
          {display.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      )}

      <div className="mt-10 bg-[#4a0a0a] rounded-3xl p-6 sm:p-8 text-center border border-[#d4a94e]/40">
        <h3 className="font-royal text-[#f3dd9a] text-xl font-bold">Can&apos;t find your dream design?</h3>
        <p className="text-[#e8c872]/80 text-[14px] mt-2">Send us a photo on WhatsApp — our karigars will hand-make it. Bridal orders need 30–45 days.</p>
        <div className="flex justify-center gap-3 mt-4">
          <a href="https://wa.me/923212468490?text=Assalam-o-Alaikum! I have a design photo, please guide me." target="_blank" className="bg-[#1faa53] text-white px-6 py-2.5 rounded-full text-sm font-semibold">Send Design Photo ↗</a>
          <a href="/custom-order" className="border border-[#d4a94e] text-[#f3dd9a] px-6 py-2.5 rounded-full text-sm">Custom Order Form</a>
        </div>
      </div>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading collection...</div>}>
      <ShopInner />
    </Suspense>
  );
}
