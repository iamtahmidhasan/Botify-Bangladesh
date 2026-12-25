import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import type { UserRole } from "../../generated/prisma/enums";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: UserRole;
}

const ALLOWED_ADMIN_ROLES: UserRole[] = [
  "HQ_ADMIN",
  "CAMPUS_COORDINATOR",
  "ASSISTANT_COORDINATOR",
];

function isBootstrapAdminEmail(email: string): boolean {
  const raw = process.env.ADMIN_EMAILS ?? "";
  if (!raw.trim()) return false;
  const list = raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.toLowerCase());
}

export async function getAdminUser(): Promise<AdminUser | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) {
    return null;
  }

  let dbUser = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
    },
  });

  if (!dbUser) {
    return null;
  }

  if (dbUser.role === "MEMBER" && isBootstrapAdminEmail(dbUser.email)) {
    dbUser = await prisma.user.update({
      where: { id: dbUser.id },
      data: { role: "HQ_ADMIN" },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
      },
    });
  }

  return dbUser;
}

export function hasAdminAccess(role: UserRole): boolean {
  return ALLOWED_ADMIN_ROLES.includes(role);
}

export async function requireAdminPage(): Promise<AdminUser> {
  const user = await getAdminUser();
  if (!user) {
    redirect("/login");
  }
  if (!hasAdminAccess(user.role)) {
    redirect("/?error=unauthorized");
  }
  return user;
}

export async function requireAdminApi(): Promise<
  { user: AdminUser } | { error: string; status: 401 | 403 }
> {
  const user = await getAdminUser();
  if (!user) {
    return { error: "Unauthorized", status: 401 };
  }
  if (!hasAdminAccess(user.role)) {
    return { error: "Forbidden", status: 403 };
  }
  return { user };
}
