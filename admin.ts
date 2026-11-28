import { cookies } from "next/headers";

export const ADMIN_COOKIE = "wnb_admin";
export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "waneeza123";
}
export async function isAdmin() {
  const c = await cookies();
  return c.get(ADMIN_COOKIE)?.value === "authenticated";
}
export function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120) || `item-${Date.now()}`;
}
export function orderNumber() {
  const d = new Date();
  const y = String(d.getFullYear()).slice(2);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const r = Math.floor(1000 + Math.random() * 9000);
  return `WNB-${y}${m}-${r}`;
}
