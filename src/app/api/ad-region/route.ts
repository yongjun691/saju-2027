import { consentPolicy } from "@/lib/consent";

export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase() ?? "";
  const { region } = consentPolicy(country);
  const googleAds = /^[A-Z]{2}$/.test(country) &&
    !["XX", "ZZ", "EU", "UK"].includes(country) &&
    !["eea", "uk", "ch"].includes(region);
  return Response.json({ googleAds }, { headers: { "Cache-Control": "private, no-store" } });
}
