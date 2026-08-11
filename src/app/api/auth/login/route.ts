import { NextResponse } from "next/server";
import { z } from "zod";
import { authenticateUser, createSession } from "@/lib/auth";

const schema = z.object({ email: z.string().email(), password: z.string().min(8) });

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Enter your email and password." }, { status: 400 }); }
  const input = schema.safeParse(body);
  if (!input.success) return NextResponse.json({ error: "Enter a valid email and an 8-character password." }, { status: 400 });
  const user = await authenticateUser(input.data.email, input.data.password);
  if (!user) return NextResponse.json({ error: "We couldn't match that email and password." }, { status: 401 });
  await createSession(user);
  return NextResponse.json({ user });
}
