"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatPKR } from "@/lib/shop";

type Order = {
  orderNumber: string; customerName: string; phone: string; city?: string | null;
  orderType: string; items: { name: string; qty: number; price: number; meta?: string }[];
  totalAmount: number; status: string; notes?: string | null; deliveryDate?: string | null;
  createdAt?: string;
};

const steps = ["pending", "confirmed", "in_progress", "ready", "delivered"];
const labels: Record<string, string> = {
  pending: "Order Received", confirmed: "Confirmed", in_progress: "Hand Work in Progress", ready: "Ready / Packed", delivered: "Delivered",
};

function TrackInner() {
  const sp = useSearchParams();
  const [orderNo, setOrderNo] = useState(sp.get("order") || "");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup(no?: string) {
    const num = (no || orderNo).trim();
    if (!num) return alert("Enter order number");
    setLoading(true); setErr(""); setOrder(null);
    try {
      const res = await fetch(`/api/orders?track=${encodeURIComponent(num.toUpperCase())}&phone=${encodeURIComponent(phone)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Not found");
      setOrder(data);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Order not found. Check number on your receipt / WhatsApp.");
    } finally { setLoading(false); }
  }

  useEffect(() => {
    const o = sp.get("order");
    if (o) lookup(o);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const idx = order ? steps.indexOf(order.status) : -1;

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center">
        <p className="font-royal text-[#8f6a22] tracking-[0.4em] text-[12px]">WANEEZA NOOR BRIDAL</p>
        <h1 className="font-royal text-[clamp(1.8rem,4vw,2.6rem)] font-bold text-[#4a0a0a]">Track Your Order</h1>
        <p className="text-stone-600 text-[14px] mt-1">Enter order number from your receipt (e.g. WNB-25XX-XXXX)</p>
      </div>

      <div className="mt-6 bg-white rounded-3xl border border-[#e8c872]/60 p-5 sm:p-6 shadow-sm">
        <div className="grid sm:grid-cols-[1fr_140px_auto] gap-2">
          <input value={orderNo} onChange={(e) => setOrderNo(e.target.value)} placeholder="Order Number *" className="border border-stone-200 rounded-xl px-4 py-3 text-sm font-mono uppercase" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone (optional)" className="border border-stone-200 rounded-xl px-4 py-3 text-sm" />
          <button onClick={() => lookup()} disabled={loading} className="royal-gradient text-[#f3dd9a] font-royal font-bold tracking-widest rounded-xl px-6 py-3 text-sm border border-[#d4a94e]/40 disabled:opacity-60">
            {loading ? "..." : "TRACK ✦"}
          </button>
        </div>
        {err && <p className="mt-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">{err} — Need help? <a className="underline" href="https://wa.me/923212468490" target="_blank">WhatsApp us</a></p>}
      </div>

      {order && (
        <div className="mt-5 bg-white rounded-3xl border-2 border-[#d4a94e]/60 overflow-hidden">
          <div className="royal-gradient px-6 py-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[#f3dd9a] text-xl font-bold">{order.orderNumber}</p>
              <p className="text-[#e8c872]/80 text-[13px]">{order.customerName} • {order.phone} {order.city ? `• ${order.city}` : ""}</p>
            </div>
            <span className={`px-4 py-1.5 rounded-full text-[12px] font-bold tracking-widest ${order.status === "cancelled" ? "bg-red-600 text-white" : order.status === "delivered" ? "bg-green-500 text-white" : "bg-[#d4a94e] text-[#2a0606]"}`}>
              {order.status === "cancelled" ? "CANCELLED" : (labels[order.status] || order.status).toUpperCase()}
            </span>
          </div>

          {order.status !== "cancelled" && (
            <div className="px-6 py-5">
              <div className="flex items-center">
                {steps.map((s, i) => (
                  <div key={s} className="flex-1 flex items-center last:flex-none">
                    <div className="flex flex-col items-center">
                      <div className={`w-9 h-9 grid place-items-center rounded-full border-2 text-sm font-bold ${i <= idx ? "bg-[#4a0a0a] border-[#d4a94e] text-[#f3dd9a]" : "bg-stone-100 border-stone-200 text-stone-400"}`}>
                        {i < idx ? "✓" : i + 1}
                      </div>
                      <p className={`text-[10px] sm:text-[11px] mt-1.5 text-center leading-tight max-w-[90px] ${i <= idx ? "text-[#4a0a0a] font-semibold" : "text-stone-400"}`}>{labels[s]}</p>
                    </div>
                    {i < steps.length - 1 && <div className={`h-0.5 flex-1 mx-1 mb-8 ${i < idx ? "bg-[#d4a94e]" : "bg-stone-200"}`} />}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="px-6 pb-6">
            <div className="bg-[#fffaf0] border border-[#e8c872]/50 rounded-2xl p-4">
              {order.items?.map((it, i) => (
                <div key={i} className="flex justify-between text-[14px] py-1.5 border-b border-dashed border-[#e8c872]/40 last:border-0">
                  <span>{it.name} <span className="text-stone-500">× {it.qty}</span></span>
                  <b className="text-[#4a0a0a]">{it.price ? formatPKR(it.price * it.qty) : "Rate on call"}</b>
                </div>
              ))}
              <div className="flex justify-between pt-2 font-royal font-bold text-lg text-[#4a0a0a]">
                <span>Total</span><span>{order.totalAmount ? formatPKR(order.totalAmount) : "To be confirmed"}</span>
              </div>
              {order.deliveryDate && <p className="text-[13px] text-stone-600 mt-1">Expected: {order.deliveryDate}</p>}
              {order.notes && <p className="text-[12px] text-stone-500 mt-2 whitespace-pre-line">{order.notes}</p>}
            </div>
            <div className="flex gap-2 mt-4">
              <a href={`https://wa.me/923212468490?text=${encodeURIComponent("Assalam-o-Alaikum! Order " + order.orderNumber + " ke baare me maloom karna hai.")}`} target="_blank" className="flex-1 text-center bg-[#1faa53] text-white rounded-full py-2.5 text-sm font-semibold">Ask on WhatsApp ↗</a>
              <a href="tel:03212468490" className="flex-1 text-center border border-[#4a0a0a]/20 rounded-full py-2.5 text-sm">Call Shop</a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <TrackInner />
    </Suspense>
  );
}
