import type { Prisma } from "@prisma/client";
import { demoTrips, demoUser, demoWorkspace } from "./demo-data";
import { getCurrentUser } from "./auth";
import { hasDatabase, prisma } from "./prisma";
import { formatDateRange } from "./utils";
import type { Trip, Workspace } from "./types";

type TripRecord = Prisma.TripGetPayload<{ include: { destinations: true; itineraryItems: true } }>;

export function serializeTrip(trip: TripRecord): Trip {
  return {
    id: trip.id,
    title: trip.title,
    subtitle: trip.subtitle || "A new route",
    dates: formatDateRange(trip.startDate.toISOString().slice(0, 10), trip.endDate.toISOString().slice(0, 10)),
    startDate: trip.startDate.toISOString().slice(0, 10),
    endDate: trip.endDate.toISOString().slice(0, 10),
    travelers: trip.travelers,
    budget: trip.budgetCents / 100,
    spent: 0,
    currency: trip.currency,
    status: trip.status.toLowerCase() as Trip["status"],
    updatedAt: `Updated ${new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(trip.updatedAt)}`,
    notes: trip.notes || "",
    isPublic: trip.isPublic,
    destinations: trip.destinations.sort((a, b) => a.sequence - b.sequence).map((destination) => ({ id: destination.id, name: destination.name, country: destination.country, lat: destination.latitude, lon: destination.longitude, date: destination.arrivalDate ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(destination.arrivalDate) : "", color: "#a9e5b5" })),
    itinerary: trip.itineraryItems.sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime()).map((item) => ({ id: item.id, date: new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(item.startsAt), time: new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit" }).format(item.startsAt), title: item.title, detail: item.notes || item.kind, kind: item.kind as Trip["itinerary"][number]["kind"], destinationId: item.destinationId || undefined })),
  };
}

export async function getDashboardData() {
  const user = await getCurrentUser();
  if (!user) return null;
  if (!hasDatabase() || user.id === demoUser.id) return { user, workspace: demoWorkspace, trips: demoTrips };

  try {
    const memberships = await prisma.workspaceMember.findMany({ where: { userId: user.id }, include: { workspace: { include: { trips: { include: { destinations: true, itineraryItems: true }, orderBy: { updatedAt: "desc" } } } } } });
    const membership = memberships[0];
    if (!membership) return { user, workspace: demoWorkspace, trips: demoTrips };
    const workspace: Workspace = { id: membership.workspace.id, name: membership.workspace.name, slug: membership.workspace.slug, role: membership.role.toLowerCase() as Workspace["role"], tripCount: membership.workspace.trips.length };
    const trips: Trip[] = membership.workspace.trips.map(serializeTrip);
    return { user, workspace, trips };
  } catch {
    return { user, workspace: demoWorkspace, trips: demoTrips };
  }
}
