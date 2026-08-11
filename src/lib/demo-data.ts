import type { DemoUser, Trip, Workspace } from "./types";

export const demoUser: DemoUser = {
  id: "demo-user",
  name: "Mina Reyes",
  email: "mina@routequilt.app",
};

export const demoWorkspace: Workspace = {
  id: "demo-workspace",
  name: "Mina's travel studio",
  slug: "minas-travel-studio",
  role: "owner",
  tripCount: 3,
};

export const demoTrips: Trip[] = [
  {
    id: "trip-kyoto",
    title: "Kyoto & the Seto Coast",
    subtitle: "Slow mornings, bright markets, sea air",
    dates: "Apr 18 — Apr 28, 2026",
    startDate: "2026-04-18",
    endDate: "2026-04-28",
    travelers: 2,
    budget: 4200,
    spent: 2870,
    currency: "USD",
    status: "active",
    updatedAt: "Updated 14 min ago",
    notes: "A gentle first pass through Kansai before heading west for the islands.",
    isPublic: false,
    destinations: [
      { id: "kyoto", name: "Kyoto", country: "Japan", lat: 35.0116, lon: 135.7681, date: "Apr 18", color: "#a9e5b5" },
      { id: "naoshima", name: "Naoshima", country: "Japan", lat: 34.459, lon: 133.995, date: "Apr 23", color: "#9bd3ff" },
      { id: "takamatsu", name: "Takamatsu", country: "Japan", lat: 34.3428, lon: 134.0466, date: "Apr 26", color: "#ff9d73" },
    ],
    itinerary: [
      { id: "i1", date: "Fri, Apr 18", time: "09:40", title: "Arrive at Kansai International", detail: "Airport → Kyoto Station · 1h 15m", kind: "transport", destinationId: "kyoto" },
      { id: "i2", date: "Fri, Apr 18", time: "14:00", title: "Check in at Kumo House", detail: "Higashiyama · 3 nights", kind: "stay", destinationId: "kyoto" },
      { id: "i3", date: "Sat, Apr 19", time: "07:30", title: "Philosopher's Path at first light", detail: "Walk · 2.3 km · quiet before 09:00", kind: "activity", destinationId: "kyoto" },
      { id: "i4", date: "Sun, Apr 20", time: "12:15", title: "Nishiki market tasting loop", detail: "Food · 6 stops saved", kind: "food", destinationId: "kyoto" },
      { id: "i5", date: "Thu, Apr 23", time: "10:10", title: "Shinkansen to Okayama", detail: "Kyoto → Okayama · reserved seats", kind: "transport", destinationId: "naoshima" },
      { id: "i6", date: "Fri, Apr 24", time: "11:00", title: "Art island loop", detail: "Naoshima · bikes reserved", kind: "activity", destinationId: "naoshima" },
    ],
  },
  {
    id: "trip-alps",
    title: "A week in the Alps",
    subtitle: "Cabins, trains, and blue hour",
    dates: "Sep 06 — Sep 14, 2026",
    startDate: "2026-09-06",
    endDate: "2026-09-14",
    travelers: 4,
    budget: 6800,
    spent: 1200,
    currency: "USD",
    status: "draft",
    updatedAt: "Updated yesterday",
    notes: "A shared family trip with enough room for slow afternoons.",
    isPublic: false,
    destinations: [
      { id: "zurich", name: "Zürich", country: "Switzerland", lat: 47.3769, lon: 8.5417, date: "Sep 06", color: "#c9baff" },
      { id: "zermatt", name: "Zermatt", country: "Switzerland", lat: 46.0207, lon: 7.7491, date: "Sep 09", color: "#9bd3ff" },
    ],
    itinerary: [],
  },
  {
    id: "trip-mexico",
    title: "Mexico City field notes",
    subtitle: "Tacos, type, and morning light",
    dates: "Feb 11 — Feb 17, 2026",
    startDate: "2026-02-11",
    endDate: "2026-02-17",
    travelers: 1,
    budget: 2400,
    spent: 2400,
    currency: "USD",
    status: "archived",
    updatedAt: "Archived Mar 02",
    notes: "Published reference trip for the studio.",
    isPublic: true,
    destinations: [
      { id: "cdmx", name: "Mexico City", country: "Mexico", lat: 19.4326, lon: -99.1332, date: "Feb 11", color: "#ff9d73" },
    ],
    itinerary: [],
  },
];

export function getDemoTrip(tripId: string) {
  return demoTrips.find((trip) => trip.id === tripId) ?? demoTrips[0];
}
