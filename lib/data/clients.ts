import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";

export async function getClients() {
  const owner = await getOwner();
  return prisma.client.findMany({
    where: { userId: owner.id },
    include: { _count: { select: { projects: true, payments: true, invoices: true } } },
    orderBy: { createdAt: "desc" }
  });
}
