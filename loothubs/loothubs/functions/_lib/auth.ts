import { SignJWT, jwtVerify } from "jose";
import { type AuthUser, type Env } from "./types";

const COOKIE_NAME = "lh_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export async function signSession(user: AuthUser, secret: string) {
  const key = new TextEncoder().encode(secret);
  return await new SignJWT({ role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE_SECONDS}s`)
    .sign(key);
}

export async function verifySession(token: string, secret: string): Promise<AuthUser | null> {
  try {
    const key = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, key);
    return {
      id: payload.sub as string,
      role: payload.role as AuthUser["role"],
    };
  } catch {
    return null;
  }
}

export function sessionCookie(token: string) {
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}`;
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

function readCookie(request: Request, name: string) {
  const header = request.headers.get("cookie");
  if (!header) return null;
  const match = header.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));
  return match ? match.slice(name.length + 1) : null;
}

export async function getAuthUser(request: Request, env: Env): Promise<AuthUser | null> {
  const token = readCookie(request, COOKIE_NAME);
  if (!token) return null;
  return await verifySession(token, env.JWT_SECRET);
}

export async function requireAdmin(request: Request, env: Env): Promise<AuthUser | null> {
  const user = await getAuthUser(request, env);
  if (!user || user.role !== "admin") return null;
  return user;
}
