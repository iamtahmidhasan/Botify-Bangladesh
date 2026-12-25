"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { getAdminUser, hasAdminAccess } from "@/lib/admin-auth";
import { DEFAULT_CAMPUSES } from "@/lib/default-campuses";
import type { RepRole } from "../../../../../generated/prisma/enums";

async function assertAdmin() {
  const user = await getAdminUser();
  if (!user || !hasAdminAccess(user.role)) {
    throw new Error("Unauthorized");
  }
  return user;
}

export interface SaveCampusInput {
  code: string;
  nameBn: string;
  nameEn: string;
  district?: string;
  isActive: boolean;
  monthlyGoal: number;
  sortOrder: number;
}

export interface SaveRepInput {
  id?: string;
  role: RepRole;
  name: string;
  nameBn?: string;
  phone?: string;
  email?: string;
  isActing: boolean;
  isActive: boolean;
}

export async function createCampusAction(
  input: SaveCampusInput,
  reps: SaveRepInput[]
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  try {
    await assertAdmin();
    const code = input.code.trim().toUpperCase();
    const nameBn = input.nameBn.trim();
    const nameEn = input.nameEn.trim();

    if (!code || !nameBn || !nameEn) {
      return { ok: false, error: "Code, Bangla name, and English name are required." };
    }

    const existing = await prisma.campus.findUnique({ where: { code } });
    if (existing) {
      return { ok: false, error: `Campus code "${code}" already exists.` };
    }

    const validReps = reps.filter((r) => r.name.trim().length > 0);

    const campus = await prisma.campus.create({
      data: {
        code,
        nameBn,
        nameEn,
        district: input.district?.trim() || null,
        isActive: input.isActive,
        monthlyGoal: Number(input.monthlyGoal) || 15,
        sortOrder: Number(input.sortOrder) || 0,
        representatives: {
          create: validReps.map((r) => ({
            role: r.role,
            name: r.name.trim(),
            nameBn: r.nameBn?.trim() || null,
            phone: r.phone?.trim() || null,
            email: r.email?.trim() || null,
            isActing: r.isActing,
            isActive: r.isActive,
          })),
        },
      },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/campuses");
    return { ok: true, id: campus.id };
  } catch (err) {
    console.error("createCampusAction error:", err);
    return { ok: false, error: "Failed to create campus." };
  }
}

export async function updateCampusAction(
  id: string,
  input: SaveCampusInput,
  reps: SaveRepInput[]
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await assertAdmin();
    const code = input.code.trim().toUpperCase();
    const nameBn = input.nameBn.trim();
    const nameEn = input.nameEn.trim();

    if (!code || !nameBn || !nameEn) {
      return { ok: false, error: "Code, Bangla name, and English name are required." };
    }

    const validReps = reps.filter((r) => r.name.trim().length > 0);

    await prisma.$transaction(async (tx) => {
      await tx.campus.update({
        where: { id },
        data: {
          code,
          nameBn,
          nameEn,
          district: input.district?.trim() || null,
          isActive: input.isActive,
          monthlyGoal: Number(input.monthlyGoal) || 15,
          sortOrder: Number(input.sortOrder) || 0,
        },
      });

      await tx.campusRepresentative.deleteMany({ where: { campusId: id } });

      if (validReps.length > 0) {
        await tx.campusRepresentative.createMany({
          data: validReps.map((r) => ({
            campusId: id,
            role: r.role,
            name: r.name.trim(),
            nameBn: r.nameBn?.trim() || null,
            phone: r.phone?.trim() || null,
            email: r.email?.trim() || null,
            isActing: r.isActing,
            isActive: r.isActive,
          })),
        });
      }
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/campuses");
    revalidatePath(`/admin/campuses/${id}/edit`);
    return { ok: true };
  } catch (err) {
    console.error("updateCampusAction error:", err);
    return { ok: false, error: "Failed to update campus." };
  }
}

export async function toggleCampusActiveAction(
  id: string,
  isActive: boolean
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await assertAdmin();
    await prisma.campus.update({
      where: { id },
      data: { isActive },
    });
    revalidatePath("/");
    revalidatePath("/admin/campuses");
    return { ok: true };
  } catch (err) {
    console.error("toggleCampusActiveAction error:", err);
    return { ok: false, error: "Failed to update campus status." };
  }
}

export async function deleteCampusAction(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await assertAdmin();
    await prisma.campus.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/admin/campuses");
    return { ok: true };
  } catch (err) {
    console.error("deleteCampusAction error:", err);
    return { ok: false, error: "Failed to delete campus." };
  }
}

export async function seedDefaultCampusesAction(): Promise<
  { ok: true; count: number } | { ok: false; error: string }
> {
  try {
    await assertAdmin();
    let created = 0;

    for (let i = 0; i < DEFAULT_CAMPUSES.length; i++) {
      const c = DEFAULT_CAMPUSES[i];
      const exists = await prisma.campus.findUnique({ where: { code: c.code } });
      if (exists) continue;

      const reps: {
        role: RepRole;
        name: string;
        nameBn: string | null;
        isActing: boolean;
        isActive: boolean;
      }[] = [
        {
          role: "COORDINATOR",
          name: c.coordinator,
          nameBn: c.coordinatorBn ? c.coordinator : null,
          isActing: true,
          isActive: true,
        },
      ];

      if (c.assistant) {
        reps.push({
          role: "ASSISTANT",
          name: c.assistant,
          nameBn: c.assistantBnPrefix ?? null,
          isActing: true,
          isActive: true,
        });
      }

      await prisma.campus.create({
        data: {
          code: c.code,
          nameBn: c.nameBn,
          nameEn: c.nameEn,
          isActive: true,
          monthlyGoal: 15,
          sortOrder: i + 1,
          representatives: { create: reps },
        },
      });
      created++;
    }

    revalidatePath("/");
    revalidatePath("/admin/campuses");
    return { ok: true, count: created };
  } catch (err) {
    console.error("seedDefaultCampusesAction error:", err);
    return { ok: false, error: "Failed to import default campuses." };
  }
}
