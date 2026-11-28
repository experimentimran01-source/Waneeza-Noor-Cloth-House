export const SHOP = {
  name: "Waneeza Noor",
  sub: "BRIDAL",
  tagline: "Hand Embroidery Finishing Concern, Especially Bridal, Saree & Party Wear",
  trade: "WHOLESALER & RETAILER",
  address: "Shop # 20, Sector 9/E, Jama Masjid Banaras Town, Orangi Town, Karachi",
  shortAddress: "Banaras Town, Orangi Town, Karachi",
  contacts: [
    { name: "Naeem Ahmed", phone: "0321-2468490", wa: "https://wa.me/923212468490", label: "WhatsApp & Call" },
    { name: "Arsalan Ahmed", phone: "0316-2603035", wa: "https://wa.me/923162603035", label: "Call" },
    { name: "Arsalan Ahmed", phone: "0309-9870013", wa: "https://wa.me/923099870013", label: "WhatsApp" },
  ],
  hours: "Mon – Sat: 11:00 AM – 9:30 PM • Sun: 2:00 PM – 9:30 PM",
};

export function formatPKR(n: number) {
  return "Rs " + Number(n || 0).toLocaleString("en-PK");
}

export function waOrderLink(text: string) {
  return `https://wa.me/923212468490?text=${encodeURIComponent(text)}`;
}
