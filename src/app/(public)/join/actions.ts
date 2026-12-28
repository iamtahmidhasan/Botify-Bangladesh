"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { generateNextMemberCode, normalizePhone } from "@/lib/member-utils";

export interface RegisterMemberInput {
  fullName: string;
  email: string;
  phone: string;
  campusId: string; // "OTHER" or Campus ID
  rawInstitute?: string;
  department?: string;
  semester?: string;
}

export async function registerMemberAction(
  input: RegisterMemberInput
): Promise<
  { ok: true; memberCode: string; isDuplicate: boolean } | { ok: false; error: string }
> {
  try {
    const fullName = input.fullName.trim();
    const email = input.email.trim().toLowerCase();
    const phone = normalizePhone(input.phone);

    if (!fullName || !email || phone.length < 10) {
      return {
        ok: false,
        error: "Please provide your full name, valid email, and 11-digit phone number.",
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
      return {
        ok: false,
        error: "Please enter your polytechnic institute name.",
      };
    }

    const existingDuplicate = await prisma.member.findFirst({
      where: {
        OR: [{ email }, { phone }],
      },
      select: { id: true },
    });

    const memberCode = await generateNextMemberCode(campusCode);

    await prisma.member.create({
      data: {
        memberCode,
        fullName,
        email,
        phone,
        department: input.department?.trim() || null,
        semester: input.semester?.trim() || null,
        campusId: resolvedCampusId,
        rawInstitute: isOther ? input.rawInstitute?.trim() || null : null,
        status: "PENDING",
        isDuplicate: Boolean(existingDuplicate),
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/members");

    return {
      ok: true,
      memberCode,
      isDuplicate: Boolean(existingDuplicate),
    };
  } catch (err) {
    console.error("registerMemberAction error:", err);
    return {
      ok: false,
      error: "Failed to submit registration. Please try again.",
    };
  }
}
