import type { Client, Project } from "@prisma/client";
import { createModule, createProject } from "@/lib/actions/projects";
import { Button } from "@/components/ui/button";
import { Field, SelectField, TextareaField } from "@/components/ui/field";

export function ProjectForm({ clients }: { clients: Client[] }) {
  return (
    <form action={createProject} className="grid gap-4 md:grid-cols-2">
      <SelectField label="Cliente" name="clientId" required options={clients.map((client) => ({ value: client.id, label: client.name }))} />
      <Field name="name" label="Proyecto" required />
      <SelectField label="Estado" name="status" defaultValue="active" options={["active", "paused", "completed", "cancelled"].map((value) => ({ value, label: value }))} />
      <SelectField label="Moneda" name="currency" defaultValue="MXN" options={["MXN", "USD"].map((value) => ({ value, label: value }))} />
      <Field name="totalAmount" label="Monto estimado" type="number" />
      <Field name="startDate" label="Fecha inicio" type="date" />
      <div className="md:col-span-2">
        <TextareaField name="description" label="Descripcion" />
      </div>
      <Button className="md:col-span-2" type="submit">Crear proyecto</Button>
    </form>
  );
}

export function ModuleForm({ projects }: { projects: Project[] }) {
  return (
    <form action={createModule} className="grid gap-4 md:grid-cols-2">
      <SelectField label="Proyecto" name="projectId" required options={projects.map((project) => ({ value: project.id, label: project.name }))} />
      <Field name="name" label="Modulo" required />
      <Field name="amount" label="Monto" type="number" required />
      <SelectField label="Estado" name="status" defaultValue="pending" options={["pending", "in_progress", "delivered", "paid", "cancelled"].map((value) => ({ value, label: value }))} />
      <Field name="dueDate" label="Fecha compromiso" type="date" />
      <SelectField label="Moneda" name="currency" defaultValue="MXN" options={["MXN", "USD"].map((value) => ({ value, label: value }))} />
      <div className="md:col-span-2">
        <TextareaField name="description" label="Descripcion" />
      </div>
      <Button className="md:col-span-2" type="submit">Crear modulo</Button>
    </form>
  );
}
