import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { demoUser } from "./demo-data";
import { hasDatabase, prisma } from "./prisma";

const SESSION_COOKIE = "routequilt_session";
const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "routequilt-development-secret-change-me");

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSession(user: { id: string; name: string; email: string }) {
  const token = await new SignJWT({ name: user.name, email: user.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("14d")
    .sign(secret);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getCurrentUser() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);
    const userId = payload.sub;
    if (!userId) return null;

    if (!hasDatabase() || userId === demoUser.id) return demoUser;
    return prisma.user.findUnique({ select: { id: true, name: true, email: true }, where: { id: userId } });
  } catch {
    return null;
  }
}

export async function authenticateUser(email: string, password: string) {
  if (!hasDatabase() && email.toLowerCase() === "mina@routequilt.app" && password === "routequilt") return demoUser;
  if (!hasDatabase()) return null;

  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) return null;
  return { id: user.id, name: user.name, email: user.email };
}
