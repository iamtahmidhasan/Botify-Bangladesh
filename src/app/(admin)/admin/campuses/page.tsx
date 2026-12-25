import prisma from "@/lib/prisma";
import { CampusesTable } from "@/components/admin/CampusesTable";

export const dynamic = "force-dynamic";

export default async function AdminCampusesPage() {
  const campuses = await prisma.campus.findMany({
    orderBy: [{ sortOrder: "asc" }, { code: "asc" }],
    include: {
      representatives: {
        where: { isActive: true },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  const serialized = campuses.map((c) => {
    const coordinator = c.representatives.find((r) => r.role === "COORDINATOR");
    const assistant = c.representatives.find((r) => r.role === "ASSISTANT");
    return {
      id: c.id,
      code: c.code,
      nameBn: c.nameBn,
      nameEn: c.nameEn,
      isActive: c.isActive,
      monthlyGoal: c.monthlyGoal,
      coordinatorName: coordinator?.name ?? null,
      assistantName: assistant?.name ?? null,
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-zinc-900">
          Campus Network
        </h1>
        <p className="mt-0.5 text-xs text-zinc-500">
          Manage polytechnic campuses and assign Co-ordinator &amp; Assistant representatives.
        </p>
      </div>

      <CampusesTable initialCampuses={serialized} />
    </div>
  );
}
