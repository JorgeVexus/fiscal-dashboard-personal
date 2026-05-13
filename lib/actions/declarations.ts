"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";
import { declarationSchema } from "@/lib/validations";
import { toDate } from "@/lib/actions/helpers";

export async function upsertDeclaration(formData: FormData) {
  const owner = await getOwner();
  const data = declarationSchema.parse(Object.fromEntries(formData));
  const declaration = await prisma.declaration.upsert({
    where: { userId_year_month: { userId: owner.id, year: data.year, month: data.month } },
    update: {
      incomeAmount: data.incomeAmount,
      estimatedIsr: data.estimatedIsr,
      actualIsrPaid: data.actualIsrPaid,
      paidAt: toDate(data.paidAt),
      status: data.status,
      notes: data.notes
    },
    create: {
      userId: owner.id,
      year: data.year,
      month: data.month,
      incomeAmount: data.incomeAmount,
      estimatedIsr: data.estimatedIsr,
      actualIsrPaid: data.actualIsrPaid,
      paidAt: toDate(data.paidAt),
      status: data.status,
      notes: data.notes
    }
  });

  if (data.status !== "pending") {
    const start = new Date(data.year, data.month - 1, 1);
    const end = new Date(data.year, data.month, 1);
    await prisma.payment.updateMany({
      where: { userId: owner.id, paymentDate: { gte: start, lt: end } },
      data: { isDeclared: true, declarationId: declaration.id }
    });
  }

  revalidatePath("/declarations");
  revalidatePath("/payments");
  revalidatePath("/dashboard");
}
