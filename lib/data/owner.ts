import { prisma } from "@/lib/prisma";

export async function getOwner() {
  const email = process.env.ALLOWED_EMAIL || "tu-correo@example.com";
  return prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Owner" }
  });
}
