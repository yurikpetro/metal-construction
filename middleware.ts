import { jwtVerify } from "jose/jwt/verify";
import { NextResponse, type NextRequest } from "next/server";

import { getJwtSecretKey } from "@/lib/jwt-secret";

const COOKIE = "mc_admin";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get(COOKIE)?.value;
    if (!token) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
    let payload: { sub?: string; email?: string } | null = null;
    try {
      const verified = await jwtVerify(token, getJwtSecretKey());
      payload = verified.payload as { sub?: string; email?: string };
    } catch {
      payload = null;
    }
    const sub = typeof payload?.sub === "string" ? payload.sub : null;
    const email = typeof payload?.email === "string" ? payload.email : null;
    if (!payload || !sub || !email) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("from", pathname);
      const res = NextResponse.redirect(url);
      res.cookies.delete(COOKIE);
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
