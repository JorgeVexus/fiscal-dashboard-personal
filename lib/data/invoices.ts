import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";

export async function getInvoices() {
  const owner = await getOwner();
  return prisma.invoice.findMany({
    where: { userId: owner.id },
    include: { client: true, payment: true },
    orderBy: { issueDate: "desc" }
  });
}
