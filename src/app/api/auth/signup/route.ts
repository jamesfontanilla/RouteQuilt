import { NextResponse } from "next/server";
import { z } from "zod";
import { createSession, hashPassword } from "@/lib/auth";
import { hasDatabase, prisma } from "@/lib/prisma";
import { demoUser } from "@/lib/demo-data";

const schema = z.object({ name: z.string().min(2).max(60), email: z.string().email(), password: z.string().min(8).max(100) });

export async function POST(request: Request) {
  const input = schema.safeParse(await request.json());
  if (!input.success) return NextResponse.json({ error: "Add your name, a valid email, and a password with at least 8 characters." }, { status: 400 });

  if (!hasDatabase()) {
    await createSession({ ...demoUser, name: input.data.name, email: input.data.email });
    return NextResponse.json({ user: { ...demoUser, name: input.data.name, email: input.data.email }, demoMode: true });
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email: input.data.email.toLowerCase() } });
    if (existing) return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });
    const user = await prisma.user.create({ data: { name: input.data.name, email: input.data.email.toLowerCase(), passwordHash: await hashPassword(input.data.password) } });
    const workspace = await prisma.workspace.create({ data: { name: `${input.data.name}'s travel studio`, slug: `${input.data.name}-${Date.now()}`.toLowerCase().replace(/[^a-z0-9]+/g, "-") } });
    await prisma.workspaceMember.create({ data: { userId: user.id, workspaceId: workspace.id, role: "OWNER" } });
    await createSession(user);
    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch {
    return NextResponse.json({ error: "We couldn't create your workspace. Check your database connection and try again." }, { status: 503 });
  }
}
