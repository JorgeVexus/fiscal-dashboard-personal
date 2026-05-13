export type StoredFile = {
  fileName: string;
  fileUrl: string;
  mimeType?: string;
  size?: number;
};

export async function storeDocumentMetadata(input: StoredFile): Promise<StoredFile> {
  return input;
}
