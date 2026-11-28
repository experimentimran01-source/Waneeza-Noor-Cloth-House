"use client";
import { useEffect, useState } from "react";

type T = { id: number; name: string; location?: string | null; message: string; rating?: number | null };

export default function HomeTestimonials({ initial }: { initial: T[] }) {
  const [list, setList] = useState<T[]>(initial);
  const [form, setForm] = useState({ name: "", location: "", message: "" });
  const [done, setDone] = useState(false);

  useEffect(() => { setList(initial); }, [initial]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return alert("Please write your name & review");
    const res = await fetch("/api/testimonials", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, rating: 5 }),
    });
    if (res.ok) {
      const t = await res.json();
      setList([t, ...list]);
      setForm({ name: "", location: "", message: "" });
      setDone(true);
      setTimeout(() => setDone(false), 4000);
    }
  }

  const show = list.length ? list : [
    { id: -1, name: "Sana K.", location: "Orangi Town", message: "Meri baraat ka lehenga Waneeza Noor se banwaya — hand embroidery itni nafees ke sab poochte reh gaye!", rating: 5 },
    { id: -2, name: "Farah Ahmed", location: "Banaras", message: "Wholesale rate par boutique ke liye suits liye. Quality aur finishing dono zabardast.", rating: 5 },
    { id: -3, name: "Hina", location: "Nazimabad", message: "Saree pallu ka hand work karwaya — bilkul boutique style, price bhi munasib.", rating: 5 },
  ];

  return (
    <div className="mt-8 grid lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
        {show.slice(0, 4).map((t) => (
          <div key={t.id} className="bg-white rounded-3xl border border-[#e8c872]/60 p-5 shadow-sm card-lift">
            <div className="text-[#d4a94e] tracking-widest">{"★".repeat(t.rating || 5)}</div>
            <p className="font-elegant italic text-[15px] leading-relaxed mt-2 text-stone-700">“{t.message}”</p>
            <p className="mt-3 font-semibold text-[#4a0a0a] text-[14px]">— {t.name} <span className="font-normal text-stone-500">• {t.location}</span></p>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="royal-gradient rounded-3xl p-6 border border-[#d4a94e]/50 h-fit">
        <h3 className="font-royal text-[#f3dd9a] font-bold text-lg">Share Your Experience</h3>
        <p className="text-[#e8c872]/70 text-[13px] mt-1">Your review appears instantly on the site.</p>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" className="mt-4 w-full rounded-xl bg-white/10 border border-[#d4a94e]/40 px-3 py-2.5 text-sm text-white placeholder:text-[#e8c872]/50" />
        <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Area / City" className="mt-2 w-full rounded-xl bg-white/10 border border-[#d4a94e]/40 px-3 py-2.5 text-sm text-white placeholder:text-[#e8c872]/50" />
        <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your review..." rows={4} className="mt-2 w-full rounded-xl bg-white/10 border border-[#d4a94e]/40 px-3 py-2.5 text-sm text-white placeholder:text-[#e8c872]/50" />
        <button className="mt-3 w-full bg-[#d4a94e] hover:bg-[#f3dd9a] text-[#2a0606] font-bold rounded-full py-2.5 text-sm">SUBMIT REVIEW ✦</button>
        {done && <p className="text-[#7ee2a0] text-[13px] mt-2 text-center">Shukriya! Your review is live.</p>}
      </form>
    </div>
  );
      }
