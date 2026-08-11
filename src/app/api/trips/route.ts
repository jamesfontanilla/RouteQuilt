import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { serializeTrip } from "@/lib/data";
import { getDemoTrip } from "@/lib/demo-data";
import { hasDatabase, prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

const createTripSchema = z.object({ workspaceId: z.string(), title: z.string().min(2).max(100), startDate: z.string(), endDate: z.string(), travelers: z.coerce.number().int().min(1).max(50), budget: z.coerce.number().min(0).max(10000000), currency: z.string().length(3).default("USD") });

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ trips: [getDemoTrip("trip-kyoto"), getDemoTrip("trip-alps"), getDemoTrip("trip-mexico")] });
  const memberships = await prisma.workspaceMember.findMany({ where: { userId: user.id }, select: { workspaceId: true } });
  const trips = await prisma.trip.findMany({ where: { workspaceId: { in: memberships.map((membership) => membership.workspaceId) } }, include: { destinations: true, itineraryItems: true }, orderBy: { updatedAt: "desc" } });
  return NextResponse.json({ trips });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const input = createTripSchema.safeParse(await request.json());
  if (!input.success) return NextResponse.json({ error: "Add a title, dates, travelers, and a budget." }, { status: 400 });
  if (!hasDatabase()) return NextResponse.json({ trip: { ...getDemoTrip("trip-alps"), id: `trip-${Date.now()}`, title: input.data.title, startDate: input.data.startDate, endDate: input.data.endDate, dates: `${input.data.startDate} — ${input.data.endDate}`, travelers: input.data.travelers, budget: input.data.budget, currency: input.data.currency, status: "draft" } }, { status: 201 });
  const membership = await prisma.workspaceMember.findFirst({ where: { userId: user.id, workspaceId: input.data.workspaceId }, select: { role: true } });
  if (!membership || membership.role === "VIEWER") return NextResponse.json({ error: "You need editor access to add a trip." }, { status: 403 });
  const trip = await prisma.trip.create({ data: { title: input.data.title, subtitle: "A new route", startDate: new Date(`${input.data.startDate}T12:00:00`), endDate: new Date(`${input.data.endDate}T12:00:00`), travelers: input.data.travelers, budgetCents: Math.round(input.data.budget * 100), currency: input.data.currency, workspaceId: input.data.workspaceId }, include: { destinations: true, itineraryItems: true } });
  return NextResponse.json({ trip: serializeTrip(trip) }, { status: 201 });
}
