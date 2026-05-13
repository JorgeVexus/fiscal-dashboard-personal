"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";
import { invoiceSchema } from "@/lib/validations";
import { toDate } from "@/lib/actions/helpers";

export async function createInvoice(formData: FormData) {
  const owner = await getOwner();
  const data = invoiceSchema.parse(Object.fromEntries(formData));
  await prisma.invoice.create({
    data: {
      userId: owner.id,
      clientId: data.clientId,
      paymentId: data.paymentId || null,
      uuid: data.uuid,
      folio: data.folio,
      amount: data.amount,
      currency: data.currency,
      issueDate: toDate(data.issueDate) ?? new Date(),
      recipientRfc: data.recipientRfc,
      recipientName: data.recipientName,
      cfdiUse: data.cfdiUse,
      concept: data.concept,
      status: data.status
    }
  });
  if (data.paymentId) {
    await prisma.payment.update({ where: { id: data.paymentId }, data: { isInvoiced: true } });
  }
  revalidatePath("/invoices");
  revalidatePath("/payments");
  revalidatePath("/dashboard");
}
