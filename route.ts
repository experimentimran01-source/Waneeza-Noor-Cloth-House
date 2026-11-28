import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminPassword } from "@/lib/admin";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (b.password === adminPassword()) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, "authenticated", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }
  return NextResponse.json({ error: "Wrong password" }, { status: 401 });
}
