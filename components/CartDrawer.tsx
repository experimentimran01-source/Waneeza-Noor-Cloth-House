"use client";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { formatPKR } from "../lib/shop";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total, clear } = useCart();
  const [placing, setPlacing] = useState(false);
  const [form, setForm] = useState({ customerName: "", phone: "", city: "", address: "", orderType: "retail", notes: "" });
  const [result, setResult] = useState<string | null>(null);

  async function checkout(e: React.FormEvent) {
    e.preventDefault();
    if (!items.length) return;
    if (!form.customerName.trim() || !form.phone.trim()) {
      alert("Please enter your name and phone number");
      return;
    }
    setPlacing(true);
    setResult(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName,
          phone: form.phone,
          city: form.city,
          address: form.address,
          orderType: form.orderType,
          notes: form.notes,
          items: items.map((i) => ({ productId: i.productId, name: i.name, qty: i.qty, price: i.price, image: i.image, meta: i.meta })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order failed");
      setResult(data.orderNumber);
      clear();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Order failed");
    } finally {
      setPlacing(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-[440px] bg-[#fffaf0] shadow-2xl flex flex-col border-l-2 border-[#d4a94e]">
        <div className="royal-gradient px-5 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-royal text-[#f3dd9a] text-lg font-bold tracking-wide">Your Shopping Bag</h3>
            <p className="text-[#e8c872]/70 text-[12px] tracking-widest">WANEEZA NOOR BRIDAL</p>
          </div>
          <button onClick={() => setOpen(false)} className="w-9 h-9 grid place-items-center rounded-full border border-[#d4a94e]/50 text-[#f3dd9a] hover:bg-[#d4a94e] hover:text-[#2a0606]">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {result ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 mx-auto grid place-items-center rounded-full bg-green-100 text-4xl">✓</div>
              <h4 className="font-royal text-2xl mt-4 text-[#4a0a0a]">Shukriya! Order Placed</h4>
              <p className="mt-2 text-sm text-stone-600">Your order number is</p>
              <p className="font-mono text-2xl font-bold text-[#8f1d1d] bg-[#fdf3dd] border border-dashed border-[#d4a94e] rounded-xl py-2 mt-2">{result}</p>
              <p className="text-[13px] text-stone-600 mt-3">We will call you on your phone to confirm. You can also track it from Track Order page.</p>
              <div className="flex gap-2 mt-5">
                <a href={`/track-order?order=${result}`} className="flex-1 text-center bg-[#4a0a0a] text-[#f3dd9a] rounded-full py-2.5 text-sm font-medium">Track Order</a>
                <button onClick={() => { setResult(null); setOpen(false); }} className="flex-1 border border-[#4a0a0a]/20 rounded-full py-2.5 text-sm">Continue</button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl opacity-30">✦</div>
              <p className="font-elegant text-xl mt-3 text-[#4a0a0a]">Your bag is empty</p>
              <p className="text-sm text-stone-500 mt-1">Explore our bridal, saree & party wear collection.</p>
              <button onClick={() => setOpen(false)} className="mt-5 bg-[#4a0a0a] text-[#f3dd9a] px-6 py-2.5 rounded-full text-sm">Browse Shop</button>
            </div>
          ) : (
            <>
              {items.map((i) => (
                <div key={i.name + (i.meta || "")} className="flex gap-3 bg-white rounded-2xl p-3 border border-[#e8c872]/50 shadow-sm">
                  {i.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={i.image} alt={i.name} className="w-16 h-20 object-cover rounded-xl" />
                  ) : (
                    <div className="w-16 h-20 rounded-xl royal-gradient grid place-items-center text-[#e8c872] font-royal">WN</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[14px] truncate text-[#2a0606]">{i.name}</p>
                    {i.meta && <p className="text-[12px] text-stone-500">{i.meta}</p>}
                    <p className="text-[13px] font-semibold text-[#8f1d1d] mt-0.5">{formatPKR(i.price)}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-[#fdf3dd] rounded-full px-1 py-0.5 border border-[#e8c872]/60">
                        <button onClick={() => setQty(i.name, i.qty - 1)} className="w-6 h-6 grid place-items-center rounded-full hover:bg-[#d4a94e]">−</button>
                        <span className="text-sm font-semibold w-4 text-center">{i.qty}</span>
                        <button onClick={() => setQty(i.name, i.qty + 1)} className="w-6 h-6 grid place-items-center rounded-full hover:bg-[#d4a94e]">+</button>
                      </div>
                      <button onClick={() => remove(i.name)} className="text-[12px] text-red-700 underline">Remove</button>
                    </div>
                  </div>
                </div>
              ))}

              <form onSubmit={checkout} className="bg-white rounded-2xl border border-[#e8c872]/60 p-4 space-y-3 mt-2">
                <h4 className="font-royal text-[#4a0a0a] font-bold">Checkout Details</h4>
                <input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} placeholder="Full Name *" className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm bg-[#fffaf0]" />
                <div className="grid grid-cols-2 gap-2">
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone e.g. 0321-... *" className="border border-stone-200 rounded-xl px-3 py-2.5 text-sm bg-[#fffaf0]" />
                  <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" className="border border-stone-200 rounded-xl px-3 py-2.5 text-sm bg-[#fffaf0]" />
                </div>
                <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Delivery Address" rows={2} className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm bg-[#fffaf0]" />
                <div className="grid grid-cols-2 gap-2">
                  <select value={form.orderType} onChange={(e) => setForm({ ...form, orderType: e.target.value })} className="border border-stone-200 rounded-xl px-3 py-2.5 text-sm bg-[#fffaf0]">
                    <option value="retail">Retail Order</option>
                    <option value="wholesale">Wholesale Order</option>
                    <option value="custom_embroidery">Custom Embroidery</option>
                  </select>
                  <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Notes (size, color...)" className="border border-stone-200 rounded-xl px-3 py-2.5 text-sm bg-[#fffaf0]" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-sm text-stone-600">Total</span>
                  <span className="font-royal font-bold text-xl text-[#4a0a0a]">{formatPKR(total)}</span>
                </div>
                <button disabled={placing} className="w-full royal-gradient text-[#f3dd9a] font-royal tracking-widest rounded-full py-3 text-[15px] hover:opacity-95 disabled:opacity-60 border border-[#d4a94e]/40">
                  {placing ? "PLACING ORDER..." : "PLACE ORDER ✦"}
                </button>
                <p className="text-[11px] text-center text-stone-500">Cash on Delivery & bank transfer available • Confirmation call within 24 hrs</p>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
        }
