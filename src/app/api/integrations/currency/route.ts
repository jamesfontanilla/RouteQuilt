import { NextResponse } from "next/server";
import { getCachedJson } from "@/lib/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from") || "USD";
  const to = searchParams.get("to") || "JPY";
  if (from === to) return NextResponse.json({ amount: 1, base: from, date: new Date().toISOString().slice(0, 10), rates: { [to]: 1 } });
  try {
    const data = await getCachedJson(`currency:${from}:${to}`, `https://api.frankfurter.app/latest?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`, 3600);
    return NextResponse.json(data, { headers: { "Cache-Control": "s-maxage=3600, stale-while-revalidate=7200" } });
  } catch {
    return NextResponse.json({ error: "Currency conversion is unavailable. Try again later." }, { status: 502 });
  }
}
