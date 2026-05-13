import { z } from "zod";

const optionalText = z.string().trim().optional().or(z.literal(""));
const money = z.coerce.number().min(0, "El monto debe ser positivo");

export const clientSchema = z.object({
  name: z.string().trim().min(1, "El nombre es requerido"),
  businessName: optionalText,
  rfc: optionalText,
  fiscalZipCode: optionalText,
  taxRegime: optionalText,
  cfdiUse: optionalText,
  email: optionalText,
  phone: optionalText,
  notes: optionalText
});

export const projectSchema = z.object({
  clientId: z.string().min(1, "Selecciona un cliente"),
  name: z.string().trim().min(1, "El proyecto es requerido"),
  description: optionalText,
  status: z.string().default("active"),
  currency: z.string().default("MXN"),
  totalAmount: money.optional(),
  startDate: optionalText,
  endDate: optionalText,
  notes: optionalText
});

export const moduleSchema = z.object({
  projectId: z.string().min(1, "Selecciona un proyecto"),
  name: z.string().trim().min(1, "El modulo es requerido"),
  description: optionalText,
  amount: money,
  currency: z.string().default("MXN"),
  status: z.string().default("pending"),
  dueDate: optionalText,
  deliveredAt: optionalText,
  notes: optionalText
});

export const paymentSchema = z.object({
  clientId: z.string().min(1, "Selecciona un cliente"),
  projectId: optionalText,
  moduleId: optionalText,
  amount: money,
  currency: z.string().default("MXN"),
  exchangeRate: z.coerce.number().min(0).optional(),
  amountMxn: money,
  paymentDate: z.string().min(1, "La fecha es requerida"),
  paymentMethod: optionalText,
  bankAccount: optionalText,
  reference: optionalText,
  description: optionalText,
  notes: optionalText
});

export const invoiceSchema = z.object({
  clientId: z.string().min(1, "Selecciona un cliente"),
  paymentId: optionalText,
  uuid: optionalText,
  folio: optionalText,
  amount: money,
  currency: z.string().default("MXN"),
  issueDate: z.string().min(1, "La fecha es requerida"),
  recipientRfc: optionalText,
  recipientName: optionalText,
  cfdiUse: optionalText,
  concept: optionalText,
  status: z.string().default("issued")
});

export const declarationSchema = z.object({
  year: z.coerce.number().int().min(2020),
  month: z.coerce.number().int().min(1).max(12),
  incomeAmount: money,
  estimatedIsr: money,
  actualIsrPaid: z.coerce.number().min(0).optional(),
  paidAt: optionalText,
  status: z.string().default("pending"),
  notes: optionalText
});

export const documentSchema = z.object({
  relatedType: z.string().default("general"),
  relatedId: optionalText,
  fileName: z.string().trim().min(1, "El nombre de archivo es requerido"),
  fileUrl: z.string().trim().min(1, "La URL o ruta es requerida"),
  fileType: optionalText,
  mimeType: optionalText,
  size: z.coerce.number().min(0).optional(),
  notes: optionalText
});
