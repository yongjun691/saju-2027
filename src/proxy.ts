import { NextRequest, NextResponse } from "next/server";
import { englishPath, isPilot, koreanOnly, koreanPath, preferredLocale } from "./lib/pilot";

export function proxy(request: NextRequest) {
  if (!["GET","HEAD"].includes(request.method)) return NextResponse.next();
  const url = request.nextUrl.clone();
  const path = koreanPath(url.pathname);
  const other = koreanOnly.includes(path.slice(1)) || path.startsWith("/ilju/");
  if (!isPilot(path) && !other) return NextResponse.next();

  const param = url.searchParams.get("lang");
  const action = param === "en" || param === "ko" || param === "auto" ? param : null;
  const lang = preferredLocale(request.headers, action ?? request.cookies.get("saju_lang")?.value);
  const destination = lang === "en" ? englishPath(path) : path;
  if (action) url.searchParams.delete("lang");
  if (other && lang === "en") {
    // Keep an explicit way back to the requested Korean quiz.
    url.searchParams.set("original", path.startsWith("/ilju/") ? "/ilju" : path);
  }
  if (lang === "en") {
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
  if (action) response.cookies.set("saju_lang", action === "auto" ? "" : action, {
    path: "/", sameSite: "lax", httpOnly: true, secure: url.protocol === "https:",
    maxAge: action === "auto" ? 0 : 30 * 86400,
  });
  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/|images/|promo/|.*\\..*).*)"],
};
