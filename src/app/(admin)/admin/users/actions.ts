"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { getAdminUser } from "@/lib/admin-auth";
import type { UserRole } from "../../../../../generated/prisma/enums";

async function assertHqAdmin() {
  const actor = await getAdminUser();
  if (!actor || actor.role !== "HQ_ADMIN") {
    throw new Error("Unauthorized");
  }
  return actor;
}

export async function updateUserRoleAction(
  targetUserId: string,
  nextRole: UserRole
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const actor = await assertHqAdmin();

    if (actor.id === targetUserId) {
      return {
        ok: false,
        error: "Super Admin cannot change their own role.",
      };
    }

    const existing = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true, role: true },
    });
    if (!existing) {
      return { ok: false, error: "User not found." };
    }

    await prisma.user.update({
      where: { id: targetUserId },
      data: { role: nextRole },
    });

    await prisma.activityLog.create({
      data: {
        actorId: actor.id,
        action: "USER_ROLE_UPDATED",
        entityType: "User",
        entityId: targetUserId,
        metadata: { from: existing.role, to: nextRole },
      },
    });

    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${targetUserId}`);
    return { ok: true };
  } catch (err) {
    console.error("updateUserRoleAction error:", err);
    return { ok: false, error: "Failed to update user role." };
  }
}

export interface UpdateUserProfileInput {
  name: string;
  image?: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export async function updateUserProfileAction(
  targetUserId: string,
  input: UpdateUserProfileInput
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const actor = await assertHqAdmin();
    const name = input.name.trim();
    if (!name) {
      return { ok: false, error: "Name is required." };
    }

    const existing = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true, role: true },
    });
    if (!existing) {
      return { ok: false, error: "User not found." };
    }

    if (actor.id === targetUserId && input.role !== existing.role) {
      return {
        ok: false,
        error: "Super Admin cannot change their own role.",
      };
    }

    const parsedCreatedAt = input.createdAt ? new Date(input.createdAt) : undefined;
    const parsedUpdatedAt = input.updatedAt ? new Date(input.updatedAt) : undefined;

    await prisma.user.update({
      where: { id: targetUserId },
      data: {
        name,
        image: input.image?.trim() || null,
        ...(actor.id !== targetUserId ? { role: input.role } : {}),
        ...(parsedCreatedAt && !Number.isNaN(parsedCreatedAt.getTime())
          ? { createdAt: parsedCreatedAt }
          : {}),
        ...(parsedUpdatedAt && !Number.isNaN(parsedUpdatedAt.getTime())
          ? { updatedAt: parsedUpdatedAt }
          : {}),
      },
    });

    await prisma.activityLog.create({
      data: {
        actorId: actor.id,
        action: "USER_PROFILE_UPDATED",
        entityType: "User",
        entityId: targetUserId,
        metadata: { name, role: actor.id === targetUserId ? existing.role : input.role },
      },
    });

    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${targetUserId}`);
    return { ok: true };
  } catch (err) {
    console.error("updateUserProfileAction error:", err);
    return { ok: false, error: "Failed to update user profile." };
  }
}

export async function revokeSessionAction(
  sessionId: string,
  userId: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const actor = await assertHqAdmin();

    await prisma.session.delete({ where: { id: sessionId } });

    await prisma.activityLog.create({
      data: {
        actorId: actor.id,
        action: "USER_SESSION_REVOKED",
        entityType: "Session",
        entityId: sessionId,
        metadata: { userId },
      },
    });

    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${userId}`);
    return { ok: true };
  } catch (err) {
    console.error("revokeSessionAction error:", err);
    return { ok: false, error: "Failed to revoke session." };
  }
}

export async function revokeAllUserSessionsAction(
  userId: string
): Promise<{ ok: true; count: number } | { ok: false; error: string }> {
  try {
    const actor = await assertHqAdmin();

    const res = await prisma.session.deleteMany({ where: { userId } });

    await prisma.activityLog.create({
      data: {
        actorId: actor.id,
        action: "USER_ALL_SESSIONS_REVOKED",
        entityType: "User",
        entityId: userId,
        metadata: { count: res.count },
      },
    });

    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${userId}`);
    return { ok: true, count: res.count };
  } catch (err) {
    console.error("revokeAllUserSessionsAction error:", err);
    return { ok: false, error: "Failed to revoke sessions." };
  }
}
