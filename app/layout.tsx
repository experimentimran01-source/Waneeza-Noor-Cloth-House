import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "../components/CartProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Waneeza Noor Bridal — Hand Embroidery, Bridal, Saree & Party Wear | Karachi",
  description:
    "Waneeza Noor Bridal — Hand Embroidery Finishing Concern. Especially Bridal, Saree & Party Wear. Wholesaler & Retailer in Banaras Town, Orangi Town, Karachi. Naeem Ahmed 0321-2468490, Arsalan Ahmed 0316-2603035.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#fffaf0] text-[#2a0606] antialiased min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
