"use client";
import { useState } from "react";
import { SHOP } from "@/lib/shop";

export default function CustomOrderPage() {
  const [form, setForm] = useState({
    customerName: "", phone: "", city: "", orderType: "custom_embroidery",
    fabricDetail: "", designDetail: "", notes: "",
    bust: "", waist: "", hips: "", length: "", sleeve: "",
    deliveryDate: "", budget: "",
  });
  const [placing, setPlacing] = useState(false);
  const [orderNo, setOrderNo] = useState<string | null>(null);

  function set(k: string, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.customerName.trim() || !form.phone.trim()) return alert("Name & phone required");
    if (!form.designDetail.trim()) return alert("Please describe your design / work required");
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName,
          phone: form.phone,
          city: form.city,
          address: `Fabric: ${form.fabricDetail} | Budget: ${form.budget}`,
          orderType: "custom_embroidery",
          items: [{ productId: null, name: `Custom Embroidery — ${form.designDetail.slice(0, 80)}`, qty: 1, price: 0, meta: form.fabricDetail }],
          totalAmount: 0,
          notes: `DESIGN: ${form.designDetail}\nNOTES: ${form.notes}`,
          measurements: { bust: form.bust, waist: form.waist, hips: form.hips, length: form.length, sleeve: form.sleeve },
          deliveryDate: form.deliveryDate,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setOrderNo(data.orderNumber);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed");
    } finally { setPlacing(false); }
  }

  const input = "w-full border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm bg-white focus:border-[#d4a94e]";

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="royal-gradient rounded-[26px] p-7 sm:p-10 border border-[#d4a94e]/40 relative overflow-hidden">
        <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full border-[16px] border-[#d4a94e]/20" />
        <p className="font-royal text-[#d4a94e] tracking-[0.4em] text-[12px]">HAND EMBROIDERY FINISHING CONCERN</p>
        <h1 className="font-royal text-white text-[clamp(1.7rem,4vw,2.6rem)] font-bold mt-1">Custom Embroidery Booking</h1>
        <p className="text-[#f3dd9a]/85 mt-2 max-w-2xl text-[15px]">Bring your fabric or stitched suit — dabka, naqshi, kora, tilla, resham. Bridal • Saree pallu • Dupatta jaal • Party wear. We call you to confirm design, rate & date.</p>
        <div className="flex flex-wrap gap-2 mt-4 text-[13px]">
          <span className="bg-white/10 border border-[#d4a94e]/40 text-[#f3dd9a] px-4 py-1.5 rounded-full">⏱ Bridal: 30–45 days</span>
          <span className="bg-white/10 border border-[#d4a94e]/40 text-[#f3dd9a] px-4 py-1.5 rounded-full">⏱ Party/Saree: 12–20 days</span>
          <span className="bg-white/10 border border-[#d4a94e]/40 text-[#f3dd9a] px-4 py-1.5 rounded-full">Advance 50% on confirmation</span>
        </div>
      </div>

      {orderNo ? (
        <div className="mt-6 bg-white rounded-3xl border-2 border-[#d4a94e] p-10 text-center">
          <div className="w-20 h-20 mx-auto grid place-items-center rounded-full bg-green-100 text-4xl">✓</div>
          <h2 className="font-royal text-2xl font-bold text-[#4a0a0a] mt-4">Booking Received!</h2>
          <p className="text-stone-600 text-sm mt-2">Your booking number</p>
          <p className="font-mono text-3xl font-bold text-[#8f1d1d] mt-1">{orderNo}</p>
          <p className="text-sm text-stone-600 mt-3 max-w-md mx-auto">Our team will WhatsApp/call you within 24 hours for design photo, measurement & advance. Or message us now:</p>
          <div className="flex justify-center gap-3 mt-5">
            <a href={`https://wa.me/923212468490?text=${encodeURIComponent("Assalam-o-Alaikum! My custom booking " + orderNo + " — here is my design photo.")}`} target="_blank" className="bg-[#1faa53] text-white px-6 py-2.5 rounded-full text-sm font-semibold">Send Design on WhatsApp ↗</a>
            <a href={`/track-order?order=${orderNo}`} className="bg-[#4a0a0a] text-[#f3dd9a] px-6 py-2.5 rounded-full text-sm">Track Booking</a>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6 grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-[#e8c872]/60 p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-royal font-bold text-[#4a0a0a]">1 • Your Details</h3>
              <div className="grid sm:grid-cols-2 gap-3 mt-3">
                <input className={input} placeholder="Full Name *" value={form.customerName} onChange={(e) => set("customerName", e.target.value)} />
                <input className={input} placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                <input className={input} placeholder="City" value={form.city} onChange={(e) => set("city", e.target.value)} />
                <input className={input} type="date" value={form.deliveryDate} onChange={(e) => set("deliveryDate", e.target.value)} />
              </div>
            </div>
            <div>
              <h3 className="font-royal font-bold text-[#4a0a0a]">2 • Fabric & Design</h3>
              <div className="grid gap-3 mt-3">
                <input className={input} placeholder="Fabric detail — e.g. Red raw silk lehenga + net dupatta, unstitched" value={form.fabricDetail} onChange={(e) => set("fabricDetail", e.target.value)} />
                <textarea className={input} rows={4} placeholder="Design / work required * — e.g. Full front dabka jaal, sleeves heavy, dupatta 4-side border + booti spray. Reference: Instagram photo..." value={form.designDetail} onChange={(e) => set("designDetail", e.target.value)} />
                <div className="grid sm:grid-cols-2 gap-3">
                  <input className={input} placeholder="Budget range (optional) — e.g. 20k-30k" value={form.budget} onChange={(e) => set("budget", e.target.value)} />
                  <input className={input} placeholder="Extra notes — lining, stitching, etc." value={form.notes} onChange={(e) => set("notes", e.target.value)} />
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-royal font-bold text-[#4a0a0a]">3 • Measurements <span className="font-body font-normal text-stone-500 text-[13px]">(optional — can give later on call)</span></h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-3">
                {[["bust", "Bust"], ["waist", "Waist"], ["hips", "Hips"], ["length", "Length"], ["sleeve", "Sleeve"]].map(([k, l]) => (
                  <label key={k} className="text-[12px] text-stone-600">{l}<input className={input + " mt-1"} placeholder="inch" value={(form as Record<string, string>)[k]} onChange={(e) => set(k, e.target.value)} /></label>
                ))}
              </div>
            </div>
            <button disabled={placing} className="w-full royal-gradient text-[#f3dd9a] font-royal font-bold tracking-[0.2em] rounded-full py-3.5 border border-[#d4a94e]/50 hover:opacity-95 disabled:opacity-60">
              {placing ? "BOOKING..." : "CONFIRM BOOKING ✦"}
            </button>
          </div>

          <aside className="space-y-4">
            <div className="royal-gradient rounded-3xl p-6 border border-[#d4a94e]/50">
              <h4 className="font-royal text-[#f3dd9a] font-bold">Rate Guide</h4>
              <ul className="mt-3 space-y-2.5 text-[14px] text-[#e8c872]/90">
                <li className="flex justify-between border-b border-[#d4a94e]/20 pb-2"><span>Neckline hand work</span><b className="text-white">Rs 2,500+</b></li>
                <li className="flex justify-between border-b border-[#d4a94e]/20 pb-2"><span>Full shirt front</span><b className="text-white">Rs 8,000+</b></li>
                <li className="flex justify-between border-b border-[#d4a94e]/20 pb-2"><span>Saree border+pallu</span><b className="text-white">Rs 12,000+</b></li>
                <li className="flex justify-between border-b border-[#d4a94e]/20 pb-2"><span>Dupatta 4-side</span><b className="text-white">Rs 6,000+</b></li>
                <li className="flex justify-between"><span>Full bridal</span><b className="text-white">Rs 60,000+</b></li>
              </ul>
              <p className="text-[12px] text-[#e8c872]/60 mt-3">Final rate after seeing design photo & fabric.</p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-[#e8c872]/60">
              <h4 className="font-royal font-bold text-[#4a0a0a]">Prefer WhatsApp?</h4>
              <p className="text-[13px] text-stone-600 mt-1">Send fabric + design photos directly:</p>
              {SHOP.contacts.map((c) => (
                <a key={c.phone} href={c.wa} target="_blank" className="flex items-center justify-between mt-2 bg-[#f0fdf4] border border-green-200 rounded-xl px-3 py-2 text-[13px] hover:bg-green-100">
                  <span><b>{c.name}</b> • {c.phone}</span><span className="text-green-700 font-bold">↗</span>
                </a>
              ))}
            </div>
          </aside>
        </form>
      )}
    </main>
  );
}
