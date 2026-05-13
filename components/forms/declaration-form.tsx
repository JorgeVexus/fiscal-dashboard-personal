import { upsertDeclaration } from "@/lib/actions/declarations";
import { Button } from "@/components/ui/button";
import { Field, SelectField, TextareaField } from "@/components/ui/field";

export function DeclarationForm() {
  return (
    <form action={upsertDeclaration} className="grid gap-4 md:grid-cols-2">
      <Field name="year" label="Ano" type="number" defaultValue={new Date().getFullYear()} required />
      <Field name="month" label="Mes" type="number" defaultValue={new Date().getMonth() + 1} required />
      <Field name="incomeAmount" label="Ingresos del mes" type="number" defaultValue={0} required />
      <Field name="estimatedIsr" label="ISR estimado" type="number" defaultValue={0} required />
      <Field name="actualIsrPaid" label="ISR pagado real" type="number" />
      <Field name="paidAt" label="Fecha de pago" type="date" />
      <SelectField label="Estado" name="status" defaultValue="pending" options={["pending", "filed_zero", "filed_paid", "filed_no_payment"].map((value) => ({ value, label: value }))} />
      <div className="md:col-span-2">
        <TextareaField name="notes" label="Notas" />
      </div>
      <Button className="md:col-span-2" type="submit">Guardar declaracion</Button>
    </form>
  );
}
