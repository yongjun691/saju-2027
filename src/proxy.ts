import { NextRequest, NextResponse } from "next/server";
import { englishRoutes, englishPath, isPilot, koreanOnly, koreanPath, preferredLocale } from "./lib/pilot";

export function proxy(request: NextRequest) {
  if (!["GET","HEAD"].includes(request.method)) return NextResponse.next();
  const url = request.nextUrl.clone();
  const path = koreanPath(url.pathname);
  const exclusive = englishRoutes.includes(path.slice(1));
  const other = koreanOnly.includes(path.slice(1)) || path.startsWith("/ilju/");
  if (!isPilot(path) && !other && !exclusive) return NextResponse.next();

  const param = url.searchParams.get("lang");
  const action = param === "en" || param === "ko" || param === "auto" ? param : null;
  const choice = action ?? request.cookies.get("saju_lang")?.value;
  const lang = !choice && !request.headers.get("accept-language") ? (url.pathname.startsWith("/en") ? "en" : "ko") : preferredLocale(request.headers, choice);
  const target = path === "/" && url.searchParams.has("from") ? "/saju-2027" : path;
  const destination = exclusive
    ? (action && lang === "ko" ? "/" : "/en" + path)
    : lang === "en" ? englishPath(target) : target;
  if (action) url.searchParams.delete("lang");
  if (other && lang === "en") {
    // Keep an explicit way back to the requested Korean quiz.
    url.searchParams.set("original", path.startsWith("/ilju/") ? "/ilju" : path);
  }
  if (destination.startsWith("/en") || action) {
    // Allow campaign tags and guardian compatibility, never forward personal fields.
    for (const key of Array.from(url.searchParams.keys())) {
      if (/^(name|birth|birthdate|birthday|dob|nickname)$/i.test(key)) url.searchParams.delete(key);
    }
  }
  url.pathname = destination;
  if (url.pathname === request.nextUrl.pathname && url.search === request.nextUrl.search) {
    return NextResponse.next();
  }
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept-Language, Cookie");
  if (action) response.cookies.set("saju_lang", action === "auto" ? "" : action, {
    path: "/", sameSite: "lax", httpOnly: true, secure: url.protocol === "https:",
    maxAge: action === "auto" ? 0 : 365 * 86400,
  });
  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/|images/|promo/|.*\\..*).*)"],
};
