import { NextResponse } from "next/server";
import { getCachedJson } from "@/lib/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");
  if (!lat || !lon) return NextResponse.json({ error: "Latitude and longitude are required." }, { status: 400 });
  try {
    const data = await getCachedJson(`weather:${lat}:${lon}`, `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`, 900);
    return NextResponse.json(data, { headers: { "Cache-Control": "s-maxage=900, stale-while-revalidate=1800" } });
  } catch {
    return NextResponse.json({ error: "Weather is taking a pause. Try again in a moment." }, { status: 502 });
  }
}
