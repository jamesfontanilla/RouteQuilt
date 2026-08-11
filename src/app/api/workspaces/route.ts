import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { hasDatabase, prisma } from "@/lib/prisma";
import { demoWorkspace } from "@/lib/demo-data";
import { slugify } from "@/lib/utils";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  if (!hasDatabase()) return NextResponse.json({ workspaces: [demoWorkspace] });
  const memberships = await prisma.workspaceMember.findMany({ where: { userId: user.id }, include: { workspace: { include: { _count: { select: { trips: true } } } } } });
  return NextResponse.json({ workspaces: memberships.map((membership) => ({ id: membership.workspace.id, name: membership.workspace.name, slug: membership.workspace.slug, role: membership.role.toLowerCase(), tripCount: membership.workspace._count.trips })) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const body = await request.json();
  if (!body.name || typeof body.name !== "string") return NextResponse.json({ error: "Workspace name is required." }, { status: 400 });
  if (!hasDatabase()) return NextResponse.json({ workspace: { ...demoWorkspace, id: `workspace-${Date.now()}`, name: body.name, slug: slugify(body.name) } }, { status: 201 });
  const workspace = await prisma.workspace.create({ data: { name: body.name, slug: `${slugify(body.name)}-${Date.now()}`, memberships: { create: { userId: user.id, role: "OWNER" } } } });
  return NextResponse.json({ workspace }, { status: 201 });
}
