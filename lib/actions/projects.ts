"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { moduleSchema, projectSchema } from "@/lib/validations";
import { getOwner } from "@/lib/data/owner";
import { toDate } from "@/lib/actions/helpers";

export async function createProject(formData: FormData) {
  const owner = await getOwner();
  const data = projectSchema.parse(Object.fromEntries(formData));
  await prisma.project.create({
    data: {
      userId: owner.id,
      clientId: data.clientId,
      name: data.name,
      description: data.description,
      status: data.status,
      currency: data.currency,
      totalAmount: data.totalAmount,
      startDate: toDate(data.startDate),
      endDate: toDate(data.endDate)
    }
  });
  revalidatePath("/projects");
  revalidatePath("/dashboard");
}

export async function createModule(formData: FormData) {
  const data = moduleSchema.parse(Object.fromEntries(formData));
  await prisma.module.create({
    data: {
      projectId: data.projectId,
      name: data.name,
      description: data.description,
      amount: data.amount,
      currency: data.currency,
      status: data.status,
      dueDate: toDate(data.dueDate),
      deliveredAt: toDate(data.deliveredAt)
    }
  });
  revalidatePath("/projects");
  revalidatePath("/dashboard");
}
