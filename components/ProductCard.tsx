"use client";
import { useCart } from "./CartProvider";
import { formatPKR } from "@/lib/shop";

export type P = {
  id: number;
  name: string;
  price: number;
  wholesalePrice?: number | null;
  images?: string[] | null;
  categoryName?: string | null;
  categorySlug?: string | null;
  fabric?: string | null;
  workType?: string | null;
  featured?: boolean | null;
};

export default function ProductCard({ p }: { p: P }) {
  const { add, setOpen } = useCart();
  const img = p.images?.[0];

  return (
    <div className="group card-lift bg-white rounded-[22px] overflow-hidden border border-[#e8c872]/50 flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#2a0606]">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        ) : (
          <div className="w-full h-full royal-gradient grid place-items-center text-[#e8c872] font-royal text-3xl">WNB</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a0606]/70 via-transparent to-transparent opacity-80" />
        {p.featured && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-[#d4a94e] to-[#f3dd9a] text-[#2a0606] text-[11px] font-bold tracking-widest px-3 py-1 rounded-full shadow">✦ FEATURED</span>
        )}
        {p.categoryName && (
          <span className="absolute top-3 right-3 bg-black/55 backdrop-blur text-[#f3dd9a] text-[11px] tracking-widest px-3 py-1 rounded-full border border-[#d4a94e]/40">{p.categoryName.toUpperCase()}</span>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={() => { add({ productId: p.id, name: p.name, price: p.price, qty: 1, image: img || undefined, meta: p.fabric || undefined }); setOpen(true); }}
            className="flex-1 bg-[#d4a94e] hover:bg-[#f3dd9a] text-[#2a0606] text-[13px] font-bold rounded-full py-2.5 transition-all"
          >
            ADD TO BAG
          </button>
          <a
            href={`https://wa.me/923212468490?text=${encodeURIComponent("Assalam-o-Alaikum! I want this: " + p.name + " (" + formatPKR(p.price) + ")")}`}
            target="_blank"
            className="w-11 h-11 grid place-items-center rounded-full bg-[#1faa53] text-white text-lg hover:scale-110 transition-transform"
            title="Order on WhatsApp"
          >
            ✆
          </a>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-elegant font-semibold text-[16px] leading-snug text-[#2a0606] line-clamp-2 min-h-[44px]">{p.name}</h3>
        {p.workType && <p className="text-[12px] text-stone-500 mt-1 line-clamp-1">{p.workType}</p>}
        <div className="flex items-end justify-between mt-3">
          <div>
            <p className="font-royal font-bold text-[18px] text-[#731313]">{formatPKR(p.price)}</p>
            {p.wholesalePrice ? <p className="text-[11px] text-stone-500">Wholesale: {formatPKR(p.wholesalePrice)}</p> : null}
          </div>
          <button
            onClick={() => { add({ productId: p.id, name: p.name, price: p.price, qty: 1, image: img || undefined }); setOpen(true); }}
            className="text-[13px] font-semibold text-[#8f6a22] border border-[#d4a94e] rounded-full px-4 py-1.5 hover:bg-[#4a0a0a] hover:text-[#f3dd9a] hover:border-[#4a0a0a] transition-all"
          >
            + Bag
          </button>
        </div>
      </div>
    </div>
  );
  }
