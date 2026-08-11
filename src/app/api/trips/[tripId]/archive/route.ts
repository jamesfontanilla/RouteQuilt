import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDemoTrip } from "@/lib/demo-data";
import { hasDatabase, prisma } from "@/lib/prisma";

export async function POST(_: Request, { params }: { params: Promise<{ tripId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { tripId } = await params;
  if (!hasDatabase()) return NextResponse.json({ trip: { ...getDemoTrip(tripId), status: "archived" } });
  const trip = await prisma.trip.update({ where: { id: tripId }, data: { status: "ARCHIVED" } });
  return NextResponse.json({ trip });
}
