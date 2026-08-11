import { NextResponse } from "next/server";
import { getCachedJson } from "@/lib/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get("country") || "JP";
  const year = searchParams.get("year") || new Date().getFullYear().toString();
  try {
    const data = await getCachedJson(`holidays:${country}:${year}`, `https://date.nager.at/api/v3/PublicHolidays/${encodeURIComponent(year)}/${encodeURIComponent(country)}`, 86400);
    return NextResponse.json(data, { headers: { "Cache-Control": "s-maxage=86400, stale-while-revalidate=172800" } });
  } catch {
    return NextResponse.json({ error: "Holiday data is unavailable. Try again later." }, { status: 502 });
  }
}
