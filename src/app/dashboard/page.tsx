import { redirect } from "next/navigation";
import { getDashboardData } from "@/lib/data";
import { DashboardClient } from "./dashboard-client";

export default async function DashboardPage() {
  const data = await getDashboardData();
  if (!data) redirect("/login");
  return <DashboardClient user={data.user} workspace={data.workspace} initialTrips={data.trips} />;
}
