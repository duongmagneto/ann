import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Maintenance mode: ON now. Set NEXT_PUBLIC_MAINTENANCE=false in .env.local to disable.
const MAINTENANCE_MODE = process.env.NEXT_PUBLIC_MAINTENANCE !== "false";

export function middleware(request: NextRequest) {
  // Allow maintenance page, static files, and _next assets
  if (
    request.nextUrl.pathname.startsWith("/maintenance") ||
    request.nextUrl.pathname.startsWith("/_next") ||
    request.nextUrl.pathname.startsWith("/logo") ||
    request.nextUrl.pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  if (MAINTENANCE_MODE && request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/maintenance", request.url));
  }

  return NextResponse.next();
}
