import { countryOf } from "@/lib/pilot";
import { marketFor } from "@/lib/amazon";

export function GET(request: Request) {
  const market = marketFor(countryOf(request.headers), process.env);
  return Response.json({ market }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
