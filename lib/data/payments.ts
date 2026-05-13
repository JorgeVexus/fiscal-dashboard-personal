import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";

export async function getPayments() {
  const owner = await getOwner();
  return prisma.payment.findMany({
    where: { userId: owner.id },
    include: { client: true, project: true, module: true, invoice: true },
    orderBy: { paymentDate: "desc" }
  });
}
