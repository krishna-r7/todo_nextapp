import { NextRequest, NextResponse } from "next/server";
import {
  publicRoutes,
  protectedRoutes,
} from "./config/routes";

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  const token = request.cookies.get("token")?.value;

  const isPublicRoute = publicRoutes.includes(path);
  const isProtectedRoute = protectedRoutes.includes(path);

  // Redirect to login if not authenticated
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(
      new URL("/todos/login", request.url)
    );
  }

  // Prevent authenticated users from opening login
  if (isPublicRoute && token) {
    return NextResponse.redirect(
      new URL("/todos/dashboard", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/todos/dashboard/:path*",
    "/todos/profile/:path*",
    "/todos/login",
    "/todos/register",
  ],
};