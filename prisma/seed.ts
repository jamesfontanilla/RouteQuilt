import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("routequilt", 12);
  const user = await prisma.user.upsert({ where: { email: "mina@routequilt.app" }, update: { name: "Mina Reyes", passwordHash }, create: { name: "Mina Reyes", email: "mina@routequilt.app", passwordHash } });
  const workspace = await prisma.workspace.upsert({ where: { slug: "minas-travel-studio" }, update: { name: "Mina's travel studio" }, create: { name: "Mina's travel studio", slug: "minas-travel-studio" } });
  await prisma.workspaceMember.upsert({ where: { userId_workspaceId: { userId: user.id, workspaceId: workspace.id } }, update: { role: "OWNER" }, create: { userId: user.id, workspaceId: workspace.id, role: "OWNER" } });
  const existing = await prisma.trip.findFirst({ where: { workspaceId: workspace.id, title: "Kyoto & the Seto Coast" } });
  if (!existing) {
    await prisma.trip.create({ data: { title: "Kyoto & the Seto Coast", subtitle: "Slow mornings, bright markets, sea air", startDate: new Date("2026-04-18T12:00:00Z"), endDate: new Date("2026-04-28T12:00:00Z"), travelers: 2, budgetCents: 420000, currency: "USD", status: "ACTIVE", workspaceId: workspace.id, destinations: { create: [{ name: "Kyoto", country: "Japan", latitude: 35.0116, longitude: 135.7681, sequence: 0, arrivalDate: new Date("2026-04-18T12:00:00Z") }, { name: "Naoshima", country: "Japan", latitude: 34.459, longitude: 133.995, sequence: 1, arrivalDate: new Date("2026-04-23T12:00:00Z") }, { name: "Takamatsu", country: "Japan", latitude: 34.3428, longitude: 134.0466, sequence: 2, arrivalDate: new Date("2026-04-26T12:00:00Z") }] } } });
  }
  console.log("RouteQuilt demo data seeded.");
}

main().catch((error) => { console.error(error); process.exit(1); }).finally(() => prisma.$disconnect());
