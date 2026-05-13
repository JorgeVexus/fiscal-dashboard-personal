import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";

export async function getDocuments() {
  const owner = await getOwner();
  return prisma.document.findMany({
    where: { userId: owner.id },
    orderBy: { uploadedAt: "desc" }
  });
}
