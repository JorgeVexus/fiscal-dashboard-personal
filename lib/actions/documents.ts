"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";
import { documentSchema } from "@/lib/validations";
import { storeDocumentMetadata } from "@/lib/storage";

export async function createDocument(formData: FormData) {
  const owner = await getOwner();
  const data = documentSchema.parse(Object.fromEntries(formData));
  const stored = await storeDocumentMetadata({
    fileName: data.fileName,
    fileUrl: data.fileUrl,
    mimeType: data.mimeType,
    size: data.size
  });
  await prisma.document.create({
    data: {
      userId: owner.id,
      relatedType: data.relatedType,
      relatedId: data.relatedId,
      fileName: stored.fileName,
      fileUrl: stored.fileUrl,
      fileType: data.fileType,
      mimeType: stored.mimeType,
      size: stored.size,
      notes: data.notes
    }
  });
  revalidatePath("/documents");
}
