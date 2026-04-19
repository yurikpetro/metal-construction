import { SignJWT, jwtVerify } from "jose";

import { getJwtSecretKey } from "@/lib/jwt-secret";

const COOKIE_NAME = "mc_admin";

export { COOKIE_NAME };

export type AdminJwtPayload = {
  sub: string;
  email: string;
};

export async function signAdminToken(payload: AdminJwtPayload): Promise<string> {
  return new SignJWT({ email: payload.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecretKey());
}

export async function verifyAdminToken(token: string): Promise<AdminJwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const sub = typeof payload.sub === "string" ? payload.sub : null;
    const email = typeof payload.email === "string" ? payload.email : null;
    if (!sub || !email) return null;
    return { sub, email };
  } catch {
    return null;
  }
}
