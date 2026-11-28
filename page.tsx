"use client";
import { useEffect, useState } from "react";
import { formatPKR } from "@/lib/shop";

type Product = {
  id: number; name: string; price: number; wholesalePrice?: number | null;
  categoryId?: number | null; description?: string | null; fabric?: string | null;
  workType?: string | null; colors?: string | null; sizes?: string | null;
  images?: string[] | null; featured?: boolean | null; inStock?: boolean | null;
  stockQty?: number | null; categoryName?: string | null;
};
type Order = {
  id: number; orderNumber: string; customerName: string; phone: string; city?: string | null;
  address?: string | null; orderType: string; items: { name: string; qty: number; price: number }[];
  totalAmount: number; advancePaid?: number | null; status: string; notes?: string | null;
  deliveryDate?: string | null; createdAt?: string;
};
type Cat = { id: number; name: string; slug: string; description?: string | null; image?: string | null };
type Inq = { id: number; name: string; phone: string; service?: string | null; message: string; status?: string | null; createdAt?: string };

const emptyProduct = { name: "", price: "", wholesalePrice: "", categoryId: "", description: "", fabric: "", workType: "", colors: "", sizes: "", image: "", featured: false, inStock: true, stockQty: "20" };

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [pw, setPw] = useState("");
  const [tab, setTab] = useState<"orders" | "products" | "inquiries" | "cats">("orders");
  const [stats, setStats] = useState<{ products: number; orders: number; pending: number; revenue: number; inquiries: number } | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cats, setCats] = useState<Cat[]>([]);
  const [inqs, setInqs] = useState<Inq[]>([]);
  const [orderFilter, setOrderFilter] = useState("");
  const [editing, setEditing] = useState<(typeof emptyProduct & { id?: number }) | null>(null);
  const [seeding, setSeeding] = useState(false);

  async function check() {
    const r = await fetch("/api/admin/session").then((x) => x.json());
    setAuthed(!!r.admin);
  }
  useEffect(() => { check(); }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (r.ok) { setAuthed(true); loadAll(); }
    else alert("Wrong password");
  }

  async function loadAll() {
    const [s, p, o, c, iq] = await Promise.all([
      fetch("/api/admin/stats").then((r) => r.json()).catch(() => null),
      fetch("/api/products").then((r) => r.json()).catch(() => []),
      fetch("/api/orders").then((r) => r.json()).catch(() => []),
      fetch("/api/categories").then((r) => r.json()).catch(() => []),
      fetch("/api/inquiries").then((r) => r.json()).catch(() => []),
    ]);
    if (s && !s.error) setStats(s);
    if (Array.isArray(p)) setProducts(p);
    if (Array.isArray(o)) setOrders(o);
    if (Array.isArray(c)) setCats(c);
    if (Array.isArray(iq)) setInqs(iq);
  }

  useEffect(() => { if (authed) loadAll(); }, [authed]);

  async function seed() {
    if (!confirm("Load sample bridal catalogue (16 products)?")) return;
    setSeeding(true);
    try {
      const r = await fetch("/api/seed", { method: "POST" }).then((x) => x.json());
      alert(r.skipped ? `Catalogue already exists (${r.count} products)` : `Seeded ${r.seeded} products!`);
      loadAll();
    } finally { setSeeding(false); }
  }

  async function saveProduct() {
    if (!editing?.name || !editing.price) return alert("Name & price required");
    const payload = {
      name: editing.name,
      price: Number(editing.price),
      wholesalePrice: Number(editing.wholesalePrice) || 0,
      categoryId: editing.categoryId ? Number(editing.categoryId) : null,
      description: editing.description,
      fabric: editing.fabric,
      workType: editing.workType,
      colors: editing.colors,
      sizes: editing.sizes,
      images: editing.image ? [editing.image] : [],
      featured: editing.featured,
      inStock: editing.inStock,
      stockQty: Number(editing.stockQty) || 0,
    };
    const url = editing.id ? `/api/products/${editing.id}` : "/api/products";
    const method = editing.id ? "PUT" : "POST";
    const r = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (r.ok) { setEditing(null); loadAll(); }
    else alert("Save failed");
  }

  async function setStatus(o: Order, status: string) {
    await fetch(`/api/orders/${o.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    loadAll();
  }

  if (authed === null) return <div className="p-16 text-center text-stone-500">Loading...</div>;

  if (!authed) {
    return (
      <main className="min-h-[70vh] grid place-items-center px-4 py-12 bg-[#2a0606] relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full border-[18px] border-[#d4a94e]/20" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full border-[18px] border-[#d4a94e]/20" />
        <form onSubmit={login} className="relative w-full max-w-sm bg-[#fffaf0] rounded-[26px] p-8 border-2 border-[#d4a94e] shadow-2xl">
          <div className="w-16 h-16 mx-auto grid place-items-center rounded-full royal-gradient text-[#f3dd9a] font-royal font-black text-xl border border-[#d4a94e]">WNB</div>
          <h1 className="font-royal text-center text-2xl font-bold text-[#4a0a0a] mt-3">Admin Login</h1>
          <p className="text-center text-[13px] text-stone-500">Waneeza Noor Bridal Dashboard</p>
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Admin password" className="mt-5 w-full border border-stone-300 rounded-xl px-4 py-3 text-sm" />
          <button className="mt-3 w-full royal-gradient text-[#f3dd9a] font-royal font-bold tracking-widest rounded-full py-3 text-sm">LOGIN ✦</button>
          <p className="text-[11px] text-stone-400 text-center mt-3">Default: waneeza123 (change via ADMIN_PASSWORD env)</p>
        </form>
      </main>
    );
  }

  const filteredOrders = orders.filter((o) =>
    !orderFilter || o.orderNumber.toLowerCase().includes(orderFilter.toLowerCase()) || o.customerName.toLowerCase().includes(orderFilter.toLowerCase()) || o.phone.includes(orderFilter)
  );

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      <div className="royal-gradient rounded-3xl p-6 border border-[#d4a94e]/40 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-royal text-[#f3dd9a] text-2xl font-bold">Admin Dashboard ✦</h1>
          <p className="text-[#e8c872]/70 text-[13px]">Waneeza Noor Bridal — orders, catalogue & inquiries</p>
        </div>
        <div className="flex gap-2">
          <button onClick={seed} disabled={seeding} className="bg-[#d4a94e] text-[#2a0606] text-[13px] font-bold px-5 py-2.5 rounded-full disabled:opacity-60">{seeding ? "SEEDING..." : "✦ SEED CATALOGUE"}</button>
          <button onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); setAuthed(false); }} className="border border-[#d4a94e]/50 text-[#f3dd9a] text-[13px] px-5 py-2.5 rounded-full">Logout</button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4">
          {[
            ["Products", stats.products], ["Orders", stats.orders], ["Pending", stats.pending],
            ["Revenue", formatPKR(stats.revenue)], ["New Msgs", stats.inquiries],
          ].map(([l, v]) => (
            <div key={l as string} className="bg-white rounded-2xl border border-[#e8c872]/60 p-4 text-center">
              <p className="font-royal font-black text-xl text-[#4a0a0a]">{v}</p>
              <p className="text-[12px] tracking-widest text-stone-500">{l}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2 mt-5 overflow-x-auto no-scrollbar">
        {(["orders", "products", "inquiries", "cats"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-6 py-2.5 rounded-full text-[13px] font-bold tracking-widest whitespace-nowrap ${tab === t ? "bg-[#4a0a0a] text-[#f3dd9a]" : "bg-white border border-[#e8c872]/60 text-[#4a0a0a]"}`}>
            {t.toUpperCase()} {t === "orders" ? `(${orders.length})` : t === "products" ? `(${products.length})` : t === "inquiries" ? `(${inqs.length})` : ""}
          </button>
        ))}
        <button onClick={loadAll} className="px-5 py-2.5 rounded-full text-[13px] border border-stone-300 bg-white">↻ Refresh</button>
      </div>

      {tab === "orders" && (
        <div className="mt-4 space-y-3">
          <input value={orderFilter} onChange={(e) => setOrderFilter(e.target.value)} placeholder="Search order no, name, phone..." className="w-full max-w-md border border-stone-300 rounded-full px-5 py-2.5 text-sm" />
          {filteredOrders.map((o) => (
            <div key={o.id} className="bg-white rounded-2xl border border-[#e8c872]/60 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono font-bold text-[#8f1d1d]">{o.orderNumber}</span>
                  <span className="ml-2 text-[12px] bg-[#fdf3dd] border border-[#d4a94e]/50 rounded-full px-3 py-0.5">{o.orderType}</span>
                  <p className="text-[14px] mt-1"><b>{o.customerName}</b> • {o.phone} {o.city ? `• ${o.city}` : ""}</p>
                  <p className="text-[12px] text-stone-500">{o.items?.map((i) => `${i.name} ×${i.qty}`).join(" | ")}</p>
                  {o.notes && <p className="text-[12px] text-stone-500 whitespace-pre-line mt-1">{o.notes}</p>}
                </div>
                <div className="text-right">
                  <p className="font-royal font-bold text-lg text-[#4a0a0a]">{formatPKR(o.totalAmount)}</p>
                  <select value={o.status} onChange={(e) => setStatus(o, e.target.value)} className="mt-1 border border-stone-300 rounded-full px-3 py-1.5 text-[13px]">
                    {["pending", "confirmed", "in_progress", "ready", "delivered", "cancelled"].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <div className="flex gap-2 mt-2 justify-end">
                    <a href={`https://wa.me/92${o.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent("Assalam-o-Alaikum " + o.customerName + "! Order " + o.orderNumber + " update: ")}`} target="_blank" className="text-[12px] bg-green-600 text-white px-3 py-1 rounded-full">WhatsApp</a>
                    <button onClick={async () => { if (confirm("Delete order?")) { await fetch(`/api/orders/${o.id}`, { method: "DELETE" }); loadAll(); } }} className="text-[12px] text-red-700 underline">Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredOrders.length === 0 && <p className="text-center text-stone-500 py-10">No orders yet — share your shop link to get orders!</p>}
        </div>
      )}

      {tab === "products" && (
        <div className="mt-4">
          <button onClick={() => setEditing({ ...emptyProduct })} className="bg-[#4a0a0a] text-[#f3dd9a] text-[13px] font-bold px-6 py-2.5 rounded-full">+ ADD PRODUCT</button>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-[#e8c872]/60 p-4 flex gap-3">
                {p.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.images[0]} alt={p.name} className="w-16 h-20 object-cover rounded-xl" />
                ) : <div className="w-16 h-20 rounded-xl royal-gradient grid place-items-center text-[#e8c872] text-xs font-royal">WNB</div>}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[14px] truncate">{p.name}</p>
                  <p className="text-[13px] text-[#8f1d1d] font-bold">{formatPKR(p.price)} <span className="font-normal text-stone-500">/ W: {formatPKR(p.wholesalePrice || 0)}</span></p>
                  <p className="text-[11px] text-stone-500">{p.categoryName} {p.featured ? "• ✦ Featured" : ""} {p.inStock === false ? "• OUT OF STOCK" : ""}</p>
                  <div className="flex gap-2 mt-1.5">
                    <button onClick={() => setEditing({ name: p.name, price: String(p.price), wholesalePrice: String(p.wholesalePrice || ""), categoryId: String(p.categoryId || ""), description: p.description || "", fabric: p.fabric || "", workType: p.workType || "", colors: p.colors || "", sizes: p.sizes || "", image: p.images?.[0] || "", featured: !!p.featured, inStock: p.inStock !== false, stockQty: String(p.stockQty || 0), id: p.id })} className="text-[12px] bg-[#fdf3dd] border border-[#d4a94e] rounded-full px-3 py-1">Edit</button>
                    <button onClick={async () => { if (confirm("Delete product?")) { await fetch(`/api/products/${p.id}`, { method: "DELETE" }); loadAll(); } }} className="text-[12px] text-red-700 underline">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "inquiries" && (
        <div className="mt-4 space-y-3">
          {inqs.map((q) => (
            <div key={q.id} className="bg-white rounded-2xl border border-[#e8c872]/60 p-4 flex justify-between gap-3">
              <div>
                <p className="font-semibold text-[14px]">{q.name} • <span className="font-mono text-[#8f1d1d]">{q.phone}</span> <span className="text-[11px] bg-[#fdf3dd] border rounded-full px-2 py-0.5 ml-1">{q.service}</span></p>
                <p className="text-[14px] text-stone-700 mt-1">{q.message}</p>
              </div>
              <div className="flex flex-col gap-1.5 shrink-0">
                <a href={`https://wa.me/92${q.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent("Assalam-o-Alaikum " + q.name + "! Waneeza Noor Bridal here.")}`} target="_blank" className="text-[12px] bg-green-600 text-white px-3 py-1 rounded-full text-center">Reply</a>
                <button onClick={async () => { await fetch("/api/inquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: q.id, status: "replied" }) }); loadAll(); }} className="text-[11px] underline text-stone-500">{q.status || "new"} → done</button>
              </div>
            </div>
          ))}
          {inqs.length === 0 && <p className="text-center text-stone-500 py-10">No messages yet.</p>}
        </div>
      )}

      {tab === "cats" && (
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {cats.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl border border-[#e8c872]/60 p-4">
              <p className="font-royal font-bold text-[#4a0a0a]">{c.name}</p>
              <p className="text-[12px] text-stone-500 font-mono">/{c.slug}</p>
              <p className="text-[13px] text-stone-600 mt-1">{c.description}</p>
            </div>
          ))}
          {cats.length === 0 && <p className="text-stone-500">No categories — click Seed Catalogue.</p>}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setEditing(null)} />
          <div className="relative bg-[#fffaf0] rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 border-2 border-[#d4a94e]">
            <h3 className="font-royal font-bold text-lg text-[#4a0a0a]">{editing.id ? "Edit Product" : "Add Product"}</h3>
            <div className="grid gap-2.5 mt-4">
              <input placeholder="Product Name *" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              <div className="grid grid-cols-2 gap-2">
                <label className="text-[12px]">Retail Price (Rs)*<input value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} type="number" className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm mt-1" /></label>
                <label className="text-[12px]">Wholesale Price<input value={editing.wholesalePrice} onChange={(e) => setEditing({ ...editing, wholesalePrice: e.target.value })} type="number" className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm mt-1" /></label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select value={editing.categoryId} onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm">
                  <option value="">— Category —</option>
                  {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input placeholder="Stock Qty" value={editing.stockQty} onChange={(e) => setEditing({ ...editing, stockQty: e.target.value })} type="number" className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              </div>
              <textarea placeholder="Description" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="Fabric" value={editing.fabric} onChange={(e) => setEditing({ ...editing, fabric: e.target.value })} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
                <input placeholder="Work Type (e.g. Dabka)" value={editing.workType} onChange={(e) => setEditing({ ...editing, workType: e.target.value })} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="Colors" value={editing.colors} onChange={(e) => setEditing({ ...editing, colors: e.target.value })} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
                <input placeholder="Sizes" value={editing.sizes} onChange={(e) => setEditing({ ...editing, sizes: e.target.value })} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              </div>
              <input placeholder="Image URL (https://...)" value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} className="border border-stone-300 rounded-xl px-3 py-2.5 text-sm" />
              <div className="flex gap-4 text-[13px]">
                <label className="flex items-center gap-2"><input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Featured</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={editing.inStock} onChange={(e) => setEditing({ ...editing, inStock: e.target.checked })} /> In Stock</label>
              </div>
              <div className="flex gap-2">
                <button onClick={saveProduct} className="flex-1 bg-[#4a0a0a] text-[#f3dd9a] rounded-full py-2.5 text-sm font-bold">SAVE</button>
                <button onClick={() => setEditing(null)} className="flex-1 border rounded-full py-2.5 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
