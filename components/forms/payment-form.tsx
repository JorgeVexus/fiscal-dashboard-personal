import type { Client, Module, Project } from "@prisma/client";
import { createPayment } from "@/lib/actions/payments";
import { Button } from "@/components/ui/button";
import { Field, SelectField, TextareaField } from "@/components/ui/field";

export function PaymentForm({ clients, projects, modules }: { clients: Client[]; projects: Project[]; modules: Module[] }) {
  return (
    <form action={createPayment} className="grid gap-4 md:grid-cols-2">
      <SelectField label="Cliente" name="clientId" required options={clients.map((client) => ({ value: client.id, label: client.name }))} />
      <SelectField label="Proyecto" name="projectId" options={[{ value: "", label: "Sin proyecto" }, ...projects.map((project) => ({ value: project.id, label: project.name }))]} />
      <SelectField label="Modulo" name="moduleId" options={[{ value: "", label: "Sin modulo" }, ...modules.map((module) => ({ value: module.id, label: module.name }))]} />
      <Field name="amount" label="Monto original" type="number" required />
      <SelectField label="Moneda" name="currency" defaultValue="MXN" options={["MXN", "USD"].map((value) => ({ value, label: value }))} />
      <Field name="exchangeRate" label="Tipo de cambio" type="number" />
      <Field name="amountMxn" label="Monto MXN" type="number" required />
      <Field name="paymentDate" label="Fecha de pago" type="date" required />
      <SelectField label="Metodo" name="paymentMethod" options={["transfer", "cash", "paypal", "stripe", "wise", "other"].map((value) => ({ value, label: value }))} />
      <Field name="reference" label="Referencia" />
      <div className="md:col-span-2">
        <TextareaField name="description" label="Descripcion" />
      </div>
      <Button className="md:col-span-2" type="submit">Registrar pago</Button>
    </form>
  );
}
