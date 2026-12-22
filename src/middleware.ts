import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE } from "@/lib/cookie";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminApi = pathname.startsWith("/api/admin");
  const isPublicAdminApi =
    pathname === "/api/admin/login" || pathname === "/api/admin/logout";

  if (isAdminApi && !isPublicAdminApi) {
    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }
  }

  const response = NextResponse.next();
  if (
    pathname.startsWith("/admin") ||
    isAdminApi ||
    pathname.startsWith("/guardian-registration") ||
    pathname.startsWith("/code-of-conduct") ||
    pathname.startsWith("/player-start") ||
    pathname.startsWith("/player-end")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("Cache-Control", "no-store");
  }
  return response;
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/api/admin/:path*",
    "/guardian-registration",
    "/guardian-registration/:path*",
    "/code-of-conduct",
    "/code-of-conduct/:path*",
    "/player-start",
    "/player-start/:path*",
    "/player-end",
    "/player-end/:path*",
  ],
};
