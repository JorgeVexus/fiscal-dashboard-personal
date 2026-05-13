import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";

export async function getDeclarations() {
  const owner = await getOwner();
  return prisma.declaration.findMany({
    where: { userId: owner.id },
    include: { payments: true },
    orderBy: [{ year: "desc" }, { month: "asc" }]
  });
}
