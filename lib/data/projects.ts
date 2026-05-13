import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";

export async function getProjects() {
  const owner = await getOwner();
  return prisma.project.findMany({
    where: { userId: owner.id },
    include: { client: true, modules: true, payments: true },
    orderBy: { createdAt: "desc" }
  });
}

export async function getModules() {
  const owner = await getOwner();
  return prisma.module.findMany({
    where: { project: { userId: owner.id } },
    include: { project: { include: { client: true } }, payments: true },
    orderBy: { createdAt: "desc" }
  });
}
