"use client";
import { useState } from "react";
import { SHOP } from "@/lib/shop";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", service: "Bridal Order", message: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return alert("Please fill name, phone & message");
    setSending(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setDone(true);
      setForm({ name: "", phone: "", service: "Bridal Order", message: "" });
      setTimeout(() => setDone(false), 5000);
    } catch { alert("Failed to send. Please WhatsApp us directly."); }
    finally { setSending(false); }
  }

  const input = "w-full border border-stone-200 rounded-xl px-4 py-3 text-sm bg-white";

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center">
        <p className="font-royal text-[#8f6a22] tracking-[0.4em] text-[12px]">WE REPLY WITHIN HOURS</p>
        <h1 className="font-royal text-[clamp(1.9rem,4vw,2.8rem)] font-bold text-[#4a0a0a]">Contact & Visit</h1>
      </div>

      <div className="grid lg:grid-cols-5 gap-5 mt-8">
        {/* visiting card replica */}
        <div className="lg:col-span-3 royal-gradient rounded-[26px] border-2 border-[#d4a94e]/60 p-7 sm:p-9 relative overflow-hidden ornament-corner">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full border-[14px] border-[#d4a94e]/20" />
          <div className="absolute -bottom-24 -left-16 w-56 h-56 rounded-full border-[12px] border-[#d4a94e]/15" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-white font-bold text-lg">Naeem Ahmed</p>
                <a href="tel:03212468490" className="text-[#e8c872] font-mono">0321-2468490</a>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto grid place-items-center rounded-full border-2 border-[#e8c872] text-[#fff6df] font-royal font-black">WNB</div>
              </div>
              <div className="text-right">
                <p className="text-white font-bold text-lg">Arsalan Ahmed</p>
                <a href="tel:03162603035" className="text-[#e8c872] font-mono block">0316-2603035</a>
                <a href="tel:03099870013" className="text-[#e8c872] font-mono">0309-9870013</a>
              </div>
            </div>
            <h2 className="font-royal text-center text-white text-[clamp(1.8rem,5vw,3rem)] font-bold mt-6 tracking-wide">Waneeza Noor</h2>
            <p className="text-center font-royal text-[#e8c872] tracking-[0.5em] text-sm mt-1">— BRIDAL —</p>
            <p className="text-center text-[#f3dd9a]/85 text-[14px] mt-3 italic">{SHOP.tagline}</p>
            <p className="text-center font-royal text-white tracking-[0.3em] text-[12px] mt-3">{SHOP.trade}</p>
            <div className="gold-divider my-5" />
            <p className="text-center text-[#f3dd9a] text-[14px]">📍 {SHOP.address}</p>
            <div className="flex justify-center gap-3 mt-5">
              <a href="https://wa.me/923212468490" target="_blank" className="bg-[#1faa53] text-white px-6 py-2.5 rounded-full text-sm font-semibold">WhatsApp Naeem ↗</a>
              <a href="https://wa.me/923099870013" target="_blank" className="bg-[#d4a94e] text-[#2a0606] px-6 py-2.5 rounded-full text-sm font-bold">WhatsApp Arsalan ↗</a>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="lg:col-span-2 bg-white rounded-[26px] border border-[#e8c872]/60 p-6 sm:p-7 h-fit">
          <h3 className="font-royal font-bold text-[#4a0a0a] text-lg">Send a Message</h3>
          <p className="text-[13px] text-stone-500">We call back the same day, InshaAllah.</p>
          <div className="space-y-3 mt-4">
            <input className={input} placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className={input} placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <select className={input} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
              <option>Bridal Order</option>
              <option>Saree Order</option>
              <option>Party Wear Order</option>
              <option>Hand Embroidery Finishing</option>
              <option>Wholesale / Boutique Business</option>
              <option>Other</option>
            </select>
            <textarea className={input} rows={5} placeholder="Your message... size, color, event date?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button disabled={sending} className="w-full royal-gradient text-[#f3dd9a] font-royal font-bold tracking-widest rounded-full py-3 text-sm border border-[#d4a94e]/40 disabled:opacity-60">
              {sending ? "SENDING..." : "SEND MESSAGE ✦"}
            </button>
            {done && <p className="text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 text-[13px] text-center">✓ Message received! We will contact you soon.</p>}
          </div>
        </form>
      </div>

      <div className="mt-5 rounded-[26px] overflow-hidden border border-[#d4a94e]/40 grid md:grid-cols-2">
        <iframe title="map" src="https://www.google.com/maps?q=Jama+Masjid+Banaras+Town+Orangi+Town+Karachi&output=embed" className="w-full h-[320px]" loading="lazy" />
        <div className="bg-[#fdf3dd] p-7">
          <h3 className="font-royal font-bold text-[#4a0a0a] text-lg">Shop Timings & Info</h3>
          <ul className="mt-3 space-y-2.5 text-[14px] text-stone-700">
            <li>🕰 {SHOP.hours}</li>
            <li>📍 {SHOP.address}</li>
            <li>💳 Cash, Bank Transfer & COD (Karachi)</li>
            <li>🚚 Nationwide TCS / Leopards delivery</li>
            <li>🧵 Urgent finishing available on request</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
