import { cookies } from "next/headers";

import { prisma } from "@/lib/prisma";
import { COOKIE_NAME, verifyAdminToken } from "@/lib/auth";

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const payload = await verifyAdminToken(token);
  if (!payload) return null;
  const user = await prisma.adminUser.findUnique({ where: { id: payload.sub } });
  if (!user) return null;
  return { user, payload };
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) {
    return null;
  }
  return session;
}
