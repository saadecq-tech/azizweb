import { NextRequest, NextResponse } from "next/server"
import { jwtVerify } from "jose"

const ADMIN_SECRET = process.env.ADMIN_SECRET

async function verifyAdminJWT(token: string) {
  if (!ADMIN_SECRET) return false
  try {
    await jwtVerify(token, new TextEncoder().encode(ADMIN_SECRET))
    return true
  } catch {
    return false
  }
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Public routes that do not require admin authentication
  const isPublic = pathname === "/" || pathname.startsWith("/api/public") || pathname.startsWith("/api/admin/login")
  if (isPublic) return NextResponse.next()

  // Protect admin routes and upload endpoint
  if (pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/api/admin/") || pathname === "/api/upload") {
    if (!ADMIN_SECRET) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "ADMIN_SECRET is not configured" }, { status: 500 })
      }
      return NextResponse.json({ error: "ADMIN_SECRET is not configured" }, { status: 500 })
    }

    const token = request.cookies.get("admin_token")?.value

    if (!token) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      }
      return NextResponse.redirect(new URL("/admin-login", request.url))
    }

    // Verify JWT signature + exp (Edge-safe)
    if (!(await verifyAdminJWT(token))) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      }
      return NextResponse.redirect(new URL("/admin-login", request.url))
    }

    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*", "/api/upload"],
}
