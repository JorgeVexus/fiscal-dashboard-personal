"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { clientSchema } from "@/lib/validations";
import { getOwner } from "@/lib/data/owner";

export async function createClient(formData: FormData) {
  const owner = await getOwner();
  const data = clientSchema.parse(Object.fromEntries(formData));
  await prisma.client.create({ data: { ...data, userId: owner.id } });
  revalidatePath("/clients");
  revalidatePath("/dashboard");
}
