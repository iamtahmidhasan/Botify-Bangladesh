import prisma from "@/lib/prisma";

const BN_DIGITS: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

export function normalizePhone(raw: string): string {
  const ascii = raw.replace(/[০-৯]/g, (d) => BN_DIGITS[d] ?? d);
  const digits = ascii.replace(/\D/g, "");

  if (digits.startsWith("880") && digits.length >= 13) {
    return digits.slice(2, 13);
  }
  if (digits.startsWith("01") && digits.length >= 11) {
    return digits.slice(0, 11);
  }
  if (digits.startsWith("1") && digits.length === 10) {
    return `0${digits}`;
  }
  return digits;
}

export function getWhatsAppUrl(phone: string): string {
  const normalized = normalizePhone(phone);
  const intl = normalized.startsWith("0") ? `88${normalized}` : normalized;
  return `https://wa.me/${intl}`;
}

export async function generateNextMemberCode(
  campusCode: string | null
): Promise<string> {
  const prefix = `BTF-${campusCode ? campusCode.toUpperCase() : "OTH"}-`;

  const latest = await prisma.member.findFirst({
    where: { memberCode: { startsWith: prefix } },
    orderBy: { memberCode: "desc" },
    select: { memberCode: true },
  });

  let nextNum = 1;
  if (latest?.memberCode) {
    const tail = latest.memberCode.slice(prefix.length);
    const parsed = Number.parseInt(tail, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      nextNum = parsed + 1;
    }
  }

  return `${prefix}${String(nextNum).padStart(3, "0")}`;
}
