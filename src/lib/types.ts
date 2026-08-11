export type TripStatus = "active" | "draft" | "archived";

export type Destination = {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  date: string;
  color: string;
};

export type ItineraryItem = {
  id: string;
  date: string;
  time: string;
  title: string;
  detail: string;
  kind: "transport" | "stay" | "activity" | "food";
  destinationId?: string;
};

export type Trip = {
  id: string;
  title: string;
  subtitle: string;
  dates: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: number;
  spent: number;
  currency: string;
  status: TripStatus;
  updatedAt: string;
  destinations: Destination[];
  itinerary: ItineraryItem[];
  notes: string;
  isPublic: boolean;
};

export type Workspace = {
  id: string;
  name: string;
  slug: string;
  role: "owner" | "editor" | "viewer";
  tripCount: number;
};

export type DemoUser = {
  id: string;
  name: string;
  email: string;
};
