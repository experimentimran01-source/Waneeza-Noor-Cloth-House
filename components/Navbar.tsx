"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";
import CartDrawer from "./CartDrawer";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/custom-order", label: "Custom Embroidery" },
  { href: "/track-order", label: "Track Order" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);

  return (
    <>
      {/* top strip like visiting card */}
      <div className="bg-[#2a0606] text-[#e8c872] text-[12px] sm:text-[13px] border-b border-[#d4a94e]/25">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between gap-3">
          <p className="truncate tracking-wide">
            <span className="text-white/90">Naeem Ahmed</span> <a href="tel:03212468490" className="hover:text-white">0321-2468490</a>
            <span className="mx-2 text-[#d4a94e]/50">|</span>
            <span className="text-white/90">Arsalan Ahmed</span> <a href="tel:03162603035" className="hover:text-white">0316-2603035</a>
          </p>
          <p className="hidden md:block tracking-[0.2em] font-royal text-[11px]">WHOLESALER & RETAILER</p>
        </div>
      </div>

      <header className="sticky top-0 z-40 royal-gradient border-b border-[#d4a94e]/30 shadow-[0_10px_40px_rgba(42,6,6,0.45)]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/"><Logo /></Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-4 py-2 rounded-full text-[14px] tracking-wide transition-all ${
                    active
                      ? "bg-[#d4a94e] text-[#2a0606] font-semibold shadow-[0_4px_20px_rgba(212,169,78,0.4)]"
                      : "text-[#f3dd9a]/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              className="ml-2 px-4 py-2 rounded-full text-[13px] border border-[#d4a94e]/50 text-[#e8c872] hover:bg-[#d4a94e] hover:text-[#2a0606] transition-all"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/923212468490?text=Assalam-o-Alaikum! I want to inquire about bridal dresses."
              target="_blank"
              className="hidden sm:inline-flex items-center gap-2 bg-[#1faa53] hover:bg-[#178a43] text-white text-[13px] font-medium px-4 py-2 rounded-full transition-all"
            >
              <span>◉</span> WhatsApp
            </a>
            <button
              onClick={() => setOpen(true)}
              className="relative inline-flex items-center gap-2 bg-[#d4a94e] hover:bg-[#e8c872] text-[#2a0606] font-semibold text-[14px] px-4 py-2 rounded-full transition-all shadow-[0_4px_20px_rgba(212,169,78,0.35)]"
            >
              <span className="text-[16px]">✦</span> Bag
              {count > 0 && (
                <span className="absolute -top-2 -right-1 min-w-[22px] h-[22px] grid place-items-center rounded-full bg-[#8f1d1d] text-white text-[12px] px-1 border border-[#f3dd9a]">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobile(!mobile)}
              className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-[#d4a94e]/40 text-[#f3dd9a] text-xl"
              aria-label="menu"
            >
              {mobile ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {mobile && (
          <div className="lg:hidden border-t border-[#d4a94e]/20 px-4 py-3 flex flex-col gap-1 bg-[#2a0606]/95 backdrop-blur">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobile(false)}
                className={`px-4 py-2.5 rounded-xl text-[15px] ${pathname === l.href ? "bg-[#d4a94e] text-[#2a0606] font-semibold" : "text-[#f3dd9a]"}`}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/admin" onClick={() => setMobile(false)} className="px-4 py-2.5 rounded-xl text-[15px] text-[#e8c872] border border-[#d4a94e]/30 mt-1 text-center">
              Admin Panel
            </Link>
          </div>
        )}
      </header>
      <CartDrawer />
    </>
  );
   }
