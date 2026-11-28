import Link from "next/link";
import Logo from "./Logo";
import { SHOP } from "../lib/shop";

export default function Footer() {
  return (
    <footer className="royal-gradient text-[#f3dd9a] border-t-2 border-[#d4a94e] mt-0">
      {/* gold marquee */}
      <div className="overflow-hidden border-b border-[#d4a94e]/20 py-2.5 bg-[#2a0606]/60">
        <div className="flex whitespace-nowrap animate-marquee gap-10 text-[13px] tracking-[0.25em] font-royal">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-10 shrink-0">
              <span>HAND EMBROIDERY ✦ BRIDAL ✦ SAREE ✦ PARTY WEAR ✦ WHOLESALER & RETAILER ✦ KARACHI ✦</span>
              <span>HAND EMBROIDERY ✦ BRIDAL ✦ SAREE ✦ PARTY WEAR ✦ WHOLESALER & RETAILER ✦ KARACHI ✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 text-[14px] leading-relaxed text-[#e8c872]/80">{SHOP.tagline}.</p>
          <p className="mt-3 font-royal text-[12px] tracking-[0.3em] text-[#d4a94e]">{SHOP.trade}</p>
        </div>

        <div>
          <h4 className="font-royal font-bold tracking-widest text-[14px] text-[#f9e7b2]">SHOP</h4>
          <div className="gold-divider my-3 opacity-60" />
          <ul className="space-y-2 text-[14px] text-[#e8c872]/85">
            <li><Link href="/shop" className="hover:text-white">All Collection</Link></li>
            <li><Link href="/shop?cat=bridal" className="hover:text-white">Bridal Wear</Link></li>
            <li><Link href="/shop?cat=saree" className="hover:text-white">Sarees</Link></li>
            <li><Link href="/shop?cat=party-wear" className="hover:text-white">Party Wear</Link></li>
            <li><Link href="/custom-order" className="hover:text-white">Custom Hand Embroidery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-royal font-bold tracking-widest text-[14px] text-[#f9e7b2]">CONTACT</h4>
          <div className="gold-divider my-3 opacity-60" />
          <ul className="space-y-3 text-[14px]">
            {SHOP.contacts.map((c) => (
              <li key={c.phone}>
                <p className="text-white font-medium">{c.name}</p>
                <div className="flex gap-2 mt-0.5">
                  <a href={`tel:${c.phone.replace(/-/g, "")}`} className="text-[#e8c872] hover:text-white">{c.phone}</a>
                  <a href={c.wa} target="_blank" className="text-[#7ee2a0] hover:text-white text-[13px]">WhatsApp ↗</a>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-royal font-bold tracking-widest text-[14px] text-[#f9e7b2]">VISIT BOUTIQUE</h4>
          <div className="gold-divider my-3 opacity-60" />
          <p className="text-[14px] leading-relaxed text-[#e8c872]/85">{SHOP.address}</p>
          <p className="text-[13px] mt-3 text-[#e8c872]/70">{SHOP.hours}</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Jama+Masjid+Banaras+Town+Orangi+Town+Karachi"
            target="_blank"
            className="inline-block mt-4 px-5 py-2 rounded-full bg-[#d4a94e] text-[#2a0606] text-[13px] font-semibold hover:bg-[#f3dd9a] transition-all"
          >
            Get Directions ↗
          </a>
        </div>
      </div>

      <div className="border-t border-[#d4a94e]/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#e8c872]/60">
          <p>© {new Date().getFullYear()} Waneeza Noor Bridal • All rights reserved • Crafted with hand embroidery in Karachi</p>
          <p className="font-royal tracking-[0.3em]">WNB ✦ EST. KARACHI</p>
        </div>
      </div>
    </footer>
  );
        }
