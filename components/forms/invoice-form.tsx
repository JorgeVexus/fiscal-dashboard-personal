import type { Client, Payment } from "@prisma/client";
import { createInvoice } from "@/lib/actions/invoices";
import { Button } from "@/components/ui/button";
import { Field, SelectField, TextareaField } from "@/components/ui/field";

export function InvoiceForm({ clients, payments }: { clients: Client[]; payments: Payment[] }) {
  return (
    <form action={createInvoice} className="grid gap-4 md:grid-cols-2">
      <SelectField label="Cliente" name="clientId" required options={clients.map((client) => ({ value: client.id, label: client.name }))} />
      <SelectField label="Pago relacionado" name="paymentId" options={[{ value: "", label: "Sin pago" }, ...payments.filter((payment) => !payment.isInvoiced).map((payment) => ({ value: payment.id, label: `${payment.reference ?? "Pago"} - ${payment.amountMxn}` }))]} />
      <Field name="uuid" label="UUID" />
      <Field name="folio" label="Folio" />
      <Field name="amount" label="Monto" type="number" required />
      <SelectField label="Moneda" name="currency" defaultValue="MXN" options={["MXN", "USD"].map((value) => ({ value, label: value }))} />
      <Field name="issueDate" label="Fecha emision" type="date" required />
      <Field name="recipientRfc" label="RFC receptor" />
      <Field name="recipientName" label="Nombre receptor" />
      <Field name="cfdiUse" label="Uso CFDI" />
      <div className="md:col-span-2">
        <TextareaField name="concept" label="Concepto" />
      </div>
      <Button className="md:col-span-2" type="submit">Registrar factura</Button>
    </form>
  );
}
