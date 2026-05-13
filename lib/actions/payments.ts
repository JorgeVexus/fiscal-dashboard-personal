"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";
import { paymentSchema } from "@/lib/validations";
import { toDate } from "@/lib/actions/helpers";

export async function createPayment(formData: FormData) {
  const owner = await getOwner();
  const data = paymentSchema.parse(Object.fromEntries(formData));
  await prisma.payment.create({
    data: {
      userId: owner.id,
      clientId: data.clientId,
      projectId: data.projectId || null,
      moduleId: data.moduleId || null,
      amount: data.amount,
      currency: data.currency,
      exchangeRate: data.exchangeRate,
      amountMxn: data.amountMxn,
      paymentDate: toDate(data.paymentDate) ?? new Date(),
      paymentMethod: data.paymentMethod,
      bankAccount: data.bankAccount,
      reference: data.reference,
      description: data.description
    }
  });
  revalidatePath("/payments");
  revalidatePath("/dashboard");
}
