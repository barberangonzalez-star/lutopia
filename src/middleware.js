import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

export async function middleware(request) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token, process.env.SESSION_SECRET);

  if (!session) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  // Deja pasar sin sesión: /login, el propio /api/login, los webhooks de Meta
  // (Fase 4 — Meta les pega directo, no pueden requerir cookie) y los assets estáticos.
  matcher: [
    "/((?!login|api/login|api/webhooks|_next/static|_next/image|favicon.ico).*)",
  ],
};
