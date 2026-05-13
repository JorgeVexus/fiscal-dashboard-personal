import { createDocument } from "@/lib/actions/documents";
import { Button } from "@/components/ui/button";
import { Field, SelectField, TextareaField } from "@/components/ui/field";

export function DocumentForm() {
  const types = ["comprobante_transferencia", "factura_pdf", "factura_xml", "linea_captura", "acuse_sat", "contrato", "cotizacion", "evidencia_entrega", "captura_chat", "correo", "otro"];
  return (
    <form action={createDocument} className="grid gap-4 md:grid-cols-2">
      <Field name="fileName" label="Nombre del archivo" required />
      <Field name="fileUrl" label="URL o ruta local" required />
      <SelectField label="Tipo" name="fileType" options={types.map((value) => ({ value, label: value }))} />
      <Field name="relatedType" label="Entidad relacionada" defaultValue="general" />
      <Field name="relatedId" label="ID relacionado" />
      <Field name="mimeType" label="Mime type" />
      <Field name="size" label="Tamano bytes" type="number" />
      <div className="md:col-span-2">
        <TextareaField name="notes" label="Notas" />
      </div>
      <Button className="md:col-span-2" type="submit">Registrar documento</Button>
    </form>
  );
}
