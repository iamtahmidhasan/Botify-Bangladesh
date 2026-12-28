"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { getAdminUser, hasAdminAccess } from "@/lib/admin-auth";
import { generateNextMemberCode } from "@/lib/member-utils";
import type { MemberStatus } from "../../../../../generated/prisma/enums";

async function assertAdmin() {
  const user = await getAdminUser();
  if (!user || !hasAdminAccess(user.role)) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function updateMemberStatusAction(
  id: string,
  status: MemberStatus
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const actor = await assertAdmin();

    const existing = await prisma.member.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Member not found." };
    }

    await prisma.member.update({
      where: { id },
      data: {
        status,
        ...(status === "CONTACTED" && !existing.contactedAt
          ? { contactedAt: new Date() }
          : {}),
        ...(status === "ADDED_TO_GROUP"
          ? {
              contactedAt: existing.contactedAt ?? new Date(),
              addedToGroupAt: existing.addedToGroupAt ?? new Date(),
            }
          : {}),
      },
    });

    await prisma.activityLog.create({
      data: {
        actorId: actor.id,
        action: "MEMBER_STATUS_UPDATED",
        entityType: "Member",
        entityId: id,
        metadata: { from: existing.status, to: status },
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/members");
    return { ok: true };
  } catch (err) {
    console.error("updateMemberStatusAction error:", err);
    return { ok: false, error: "Failed to update status." };
  }
}

export async function transferMembersAction(
  memberIds: string[],
  targetCampusId: string | null
): Promise<{ ok: true; count: number } | { ok: false; error: string }> {
  try {
    const actor = await assertAdmin();
    if (actor.role !== "HQ_ADMIN") {
      return { ok: false, error: "Only HQ Admin can transfer members." };
    }

    if (memberIds.length === 0) {
      return { ok: false, error: "Select at least one member." };
    }

    let targetCode: string | null = null;
    if (targetCampusId) {
      const campus = await prisma.campus.findUnique({
        where: { id: targetCampusId },
        select: { code: true },
      });
      if (!campus) {
        return { ok: false, error: "Target campus not found." };
      }
      targetCode = campus.code;
    }

    let transferred = 0;
    for (const id of memberIds) {
      const member = await prisma.member.findUnique({
        where: { id },
        select: { id: true, memberCode: true, campusId: true },
      });
      if (!member) continue;
      if (member.campusId === targetCampusId) continue;

      const newCode = await generateNextMemberCode(targetCode);

      await prisma.member.update({
        where: { id },
        data: {
          campusId: targetCampusId,
          memberCode: newCode,
        },
      });

      await prisma.activityLog.create({
        data: {
          actorId: actor.id,
          action: "MEMBER_TRANSFERRED",
          entityType: "Member",
          entityId: id,
          metadata: {
            oldCode: member.memberCode,
            newCode,
            targetCampusId,
          },
        },
      });

      transferred++;
    }

    revalidatePath("/admin");
    revalidatePath("/admin/members");
    return { ok: true, count: transferred };
  } catch (err) {
    console.error("transferMembersAction error:", err);
    return { ok: false, error: "Failed to transfer members." };
  }
}

export async function bulkAutoMoveByKeywordsAction(
  targetCampusId: string,
  keywordsCsv: string
): Promise<{ ok: true; count: number } | { ok: false; error: string }> {
  try {
    const actor = await assertAdmin();
    if (actor.role !== "HQ_ADMIN") {
      return { ok: false, error: "Only HQ Admin can run bulk auto-move." };
    }

    const keywords = keywordsCsv
      .split(",")
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);

    if (!targetCampusId || keywords.length === 0) {
      return { ok: false, error: "Target campus and keywords are required." };
    }

    const campus = await prisma.campus.findUnique({
      where: { id: targetCampusId },
      select: { id: true, code: true },
    });
    if (!campus) {
      return { ok: false, error: "Target campus not found." };
    }

    const unassigned = await prisma.member.findMany({
      where: { campusId: null },
      select: { id: true, rawInstitute: true, memberCode: true },
    });

    const matched = unassigned.filter((m) => {
      const text = (m.rawInstitute ?? "").toLowerCase();
      return keywords.some((kw) => text.includes(kw));
    });

    for (const m of matched) {
      const newCode = await generateNextMemberCode(campus.code);
      await prisma.member.update({
        where: { id: m.id },
        data: {
          campusId: campus.id,
          memberCode: newCode,
        },
      });

      await prisma.activityLog.create({
        data: {
          actorId: actor.id,
          action: "MEMBER_BULK_MOVED",
          entityType: "Member",
          entityId: m.id,
          metadata: {
            oldCode: m.memberCode,
            newCode,
            keywords,
          },
        },
      });
    }

    revalidatePath("/admin");
    revalidatePath("/admin/members");
    return { ok: true, count: matched.length };
  } catch (err) {
    console.error("bulkAutoMoveByKeywordsAction error:", err);
    return { ok: false, error: "Failed to run bulk auto-move." };
  }
}

export async function deleteMemberAction(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const actor = await assertAdmin();
    if (actor.role !== "HQ_ADMIN") {
      return { ok: false, error: "Only HQ Admin can delete members." };
    }

    await prisma.member.delete({ where: { id } });
    revalidatePath("/admin");
    revalidatePath("/admin/members");
    return { ok: true };
  } catch (err) {
    console.error("deleteMemberAction error:", err);
    return { ok: false, error: "Failed to delete member." };
  }
}
