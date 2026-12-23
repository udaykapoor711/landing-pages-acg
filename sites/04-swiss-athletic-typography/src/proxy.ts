import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "fr"];

/** Send any path without a locale prefix to the matching page, French if the browser prefers it. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const accept = request.headers.get("accept-language") ?? "";
  const locale = /^\s*fr\b/i.test(accept) ? "fr" : "en";
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|images|favicon.ico|.*\\..*).*)"],
};
