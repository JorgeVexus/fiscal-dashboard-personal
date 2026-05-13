import { createClient } from "@/lib/actions/clients";
import { Button } from "@/components/ui/button";
import { Field, TextareaField } from "@/components/ui/field";

export function ClientForm() {
  return (
    <form action={createClient} className="grid gap-4 md:grid-cols-2">
      <Field name="name" label="Nombre comercial" required />
      <Field name="businessName" label="Razon social" />
      <Field name="rfc" label="RFC" />
      <Field name="fiscalZipCode" label="Codigo postal fiscal" />
      <Field name="taxRegime" label="Regimen fiscal" />
      <Field name="cfdiUse" label="Uso CFDI" />
      <Field name="email" label="Email" type="email" />
      <Field name="phone" label="Telefono" />
      <div className="md:col-span-2">
        <TextareaField name="notes" label="Notas" />
      </div>
      <Button className="md:col-span-2" type="submit">Crear cliente</Button>
    </form>
  );
}
