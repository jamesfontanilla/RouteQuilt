import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDemoTrip } from "@/lib/demo-data";
import { hasDatabase, prisma } from "@/lib/prisma";

export async function GET(_: Request, { params }: { params: Promise<{ tripId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { tripId } = await params;
  if (!hasDatabase()) return NextResponse.json({ trip: getDemoTrip(tripId) });
  const trip = await prisma.trip.findUnique({ where: { id: tripId }, include: { destinations: true, itineraryItems: true } });
  if (!trip) return NextResponse.json({ error: "Trip not found." }, { status: 404 });
  return NextResponse.json({ trip });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ tripId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { tripId } = await params;
  const body = await request.json();
  if (!hasDatabase()) return NextResponse.json({ trip: { ...getDemoTrip(tripId), ...body } });
  const trip = await prisma.trip.update({ where: { id: tripId }, data: { ...(body.title ? { title: body.title } : {}), ...(body.notes ? { notes: body.notes } : {}), ...(typeof body.isPublic === "boolean" ? { isPublic: body.isPublic, publicToken: body.isPublic ? `${tripId}-public` : null } : {}) } });
  return NextResponse.json({ trip });
}
