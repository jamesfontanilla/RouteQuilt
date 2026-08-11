import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { serializeTrip } from "@/lib/data";
import { getDemoTrip } from "@/lib/demo-data";
import { hasDatabase, prisma } from "@/lib/prisma";

export async function POST(_: Request, { params }: { params: Promise<{ tripId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { tripId } = await params;
  if (!hasDatabase()) return NextResponse.json({ trip: { ...getDemoTrip(tripId), id: `trip-${Date.now()}`, title: `${getDemoTrip(tripId).title} copy`, status: "draft" } }, { status: 201 });
  const source = await prisma.trip.findUnique({ where: { id: tripId }, include: { destinations: true, itineraryItems: true } });
  if (!source) return NextResponse.json({ error: "Trip not found." }, { status: 404 });
  const trip = await prisma.trip.create({ data: { title: `${source.title} copy`, subtitle: source.subtitle, startDate: source.startDate, endDate: source.endDate, travelers: source.travelers, budgetCents: source.budgetCents, currency: source.currency, notes: source.notes, workspaceId: source.workspaceId, destinations: { create: source.destinations.map(({ name, country, latitude, longitude, arrivalDate, departureDate, sequence }) => ({ name, country, latitude, longitude, arrivalDate, departureDate, sequence })) }, itineraryItems: { create: source.itineraryItems.map(({ title, kind, startsAt, endsAt, notes }) => ({ title, kind, startsAt, endsAt, notes })) } }, include: { destinations: true, itineraryItems: true } });
  return NextResponse.json({ trip: serializeTrip(trip) }, { status: 201 });
}
