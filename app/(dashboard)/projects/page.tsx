import { ModuleForm, ProjectForm } from "@/components/forms/project-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClients } from "@/lib/data/clients";
import { getModules, getProjects } from "@/lib/data/projects";
import { formatMoney } from "@/lib/format";

export default async function ProjectsPage() {
  const [clients, projects, modules] = await Promise.all([getClients(), getProjects(), getModules()]);
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Proyectos</h1><p className="text-muted-foreground">Trabajos, modulos y avance financiero.</p></div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card><CardHeader><CardTitle>Nuevo proyecto</CardTitle></CardHeader><CardContent><ProjectForm clients={clients} /></CardContent></Card>
        <Card><CardHeader><CardTitle>Nuevo modulo</CardTitle></CardHeader><CardContent><ModuleForm projects={projects} /></CardContent></Card>
      </div>
      <Card>
        <CardHeader><CardTitle>Proyectos activos</CardTitle></CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {projects.map((project) => (
            <div key={project.id} className="rounded-md border border-border p-4">
              <div className="flex items-start justify-between gap-4"><div><p className="font-semibold">{project.name}</p><p className="text-sm text-muted-foreground">{project.client.name}</p></div><span className="text-xs font-semibold uppercase text-primary">{project.status}</span></div>
              <p className="mt-3 text-sm text-muted-foreground">{project.description}</p>
              <p className="mt-3 text-sm font-medium">{project.totalAmount ? formatMoney(project.totalAmount.toNumber()) : "Sin monto"}</p>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Modulos</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm"><thead className="text-muted-foreground"><tr><th className="py-2">Modulo</th><th>Proyecto</th><th>Monto</th><th>Estado</th></tr></thead><tbody>
            {modules.map((item) => <tr key={item.id} className="border-t border-border"><td className="py-3 font-medium">{item.name}</td><td>{item.project.name}</td><td>{formatMoney(item.amount.toNumber())}</td><td>{item.status}</td></tr>)}
          </tbody></table>
        </CardContent>
      </Card>
    </div>
  );
}
