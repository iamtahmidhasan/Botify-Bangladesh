"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { getAdminUser, hasAdminAccess } from "@/lib/admin-auth";
import { generateNextMemberCode, normalizePhone } from "@/lib/member-utils";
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

export interface CreateMemberAdminInput {
  fullName: string;
  email: string;
  phone: string;
  campusId: string;
  rawInstitute?: string;
  department?: string;
  semester?: string;
  status: MemberStatus;
  notes?: string;
}

export async function createMemberAction(
  input: CreateMemberAdminInput
): Promise<{ ok: true; memberCode: string } | { ok: false; error: string }> {
  try {
    const actor = await assertAdmin();
    const fullName = input.fullName.trim();
    const email = input.email.trim().toLowerCase();
    const phone = normalizePhone(input.phone);

    if (!fullName || !email || phone.length < 10) {
      return {
        ok: false,
        error: "Full name, valid email, and 11-digit phone number are required.",
      };
    }

    const isOther = !input.campusId || input.campusId === "OTHER";
    let resolvedCampusId: string | null = null;
    let campusCode: string | null = null;

    if (!isOther) {
      const campus = await prisma.campus.findUnique({
        where: { id: input.campusId },
        select: { id: true, code: true },
      });
      if (campus) {
        resolvedCampusId = campus.id;
        campusCode = campus.code;
      }
    } else if (!input.rawInstitute?.trim()) {
      return { ok: false, error: "Institute name is required for Other Polytechnic." };
    }

    const existingDuplicate = await prisma.member.findFirst({
      where: { OR: [{ email }, { phone }] },
      select: { id: true },
    });

    const memberCode = await generateNextMemberCode(campusCode);
    const now = new Date();

    const member = await prisma.member.create({
      data: {
        memberCode,
        fullName,
        email,
        phone,
        department: input.department?.trim() || null,
        semester: input.semester?.trim() || null,
        campusId: resolvedCampusId,
        rawInstitute: isOther ? input.rawInstitute?.trim() || null : null,
        status: input.status,
        isDuplicate: Boolean(existingDuplicate),
        notes: input.notes?.trim() || null,
        contactedAt:
          input.status === "CONTACTED" || input.status === "ADDED_TO_GROUP" ? now : null,
        addedToGroupAt: input.status === "ADDED_TO_GROUP" ? now : null,
      },
    });

    await prisma.activityLog.create({
      data: {
        actorId: actor.id,
        action: "MEMBER_CREATED",
        entityType: "Member",
        entityId: member.id,
        metadata: { memberCode, status: input.status },
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/members");
    return { ok: true, memberCode };
  } catch (err) {
    console.error("createMemberAction error:", err);
    return { ok: false, error: "Failed to add member." };
  }
}

export async function updateMemberAction(
  id: string,
  input: CreateMemberAdminInput
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const actor = await assertAdmin();
    const existing = await prisma.member.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Member not found." };
    }

    const fullName = input.fullName.trim();
    const email = input.email.trim().toLowerCase();
    const phone = normalizePhone(input.phone);

    if (!fullName || !email || phone.length < 10) {
      return {
        ok: false,
        error: "Full name, valid email, and 11-digit phone number are required.",
      };
    }

    const isOther = !input.campusId || input.campusId === "OTHER";
    let resolvedCampusId: string | null = null;
    let campusCode: string | null = null;

    if (!isOther) {
      const campus = await prisma.campus.findUnique({
        where: { id: input.campusId },
        select: { id: true, code: true },
      });
      if (campus) {
        resolvedCampusId = campus.id;
        campusCode = campus.code;
      }
    } else if (!input.rawInstitute?.trim()) {
      return { ok: false, error: "Institute name is required for Other Polytechnic." };
    }

    const campusChanged = existing.campusId !== resolvedCampusId;
    const nextCode = campusChanged
      ? await generateNextMemberCode(campusCode)
      : existing.memberCode;

    const now = new Date();

    await prisma.member.update({
      where: { id },
      data: {
        memberCode: nextCode,
        fullName,
        email,
        phone,
        department: input.department?.trim() || null,
        semester: input.semester?.trim() || null,
        campusId: resolvedCampusId,
        rawInstitute: isOther ? input.rawInstitute?.trim() || null : null,
        status: input.status,
        notes: input.notes?.trim() || null,
        ...(input.status === "CONTACTED" && !existing.contactedAt
          ? { contactedAt: now }
          : {}),
        ...(input.status === "ADDED_TO_GROUP"
          ? {
              contactedAt: existing.contactedAt ?? now,
              addedToGroupAt: existing.addedToGroupAt ?? now,
            }
          : {}),
      },
    });

    await prisma.activityLog.create({
      data: {
        actorId: actor.id,
        action: "MEMBER_UPDATED",
        entityType: "Member",
        entityId: id,
        metadata: {
          memberCode: nextCode,
          fromStatus: existing.status,
          toStatus: input.status,
        },
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/members");
    revalidatePath(`/admin/members/${id}/edit`);
    return { ok: true };
  } catch (err) {
    console.error("updateMemberAction error:", err);
    return { ok: false, error: "Failed to update member." };
  }
}
