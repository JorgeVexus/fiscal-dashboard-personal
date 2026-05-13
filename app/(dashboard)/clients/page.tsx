import { ClientForm } from "@/components/forms/client-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClients } from "@/lib/data/clients";

export default async function ClientsPage() {
  const clients = await getClients();
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Clientes</h1><p className="text-muted-foreground">Datos fiscales y de contacto.</p></div>
      <Card><CardHeader><CardTitle>Nuevo cliente</CardTitle></CardHeader><CardContent><ClientForm /></CardContent></Card>
      <Card>
        <CardHeader><CardTitle>Directorio</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted-foreground"><tr><th className="py-2">Cliente</th><th>RFC</th><th>Email</th><th>Proyectos</th><th>Pagos</th></tr></thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-t border-border">
                  <td className="py-3 font-medium">{client.name}<span className="block text-xs text-muted-foreground">{client.businessName}</span></td>
                  <td>{client.rfc ?? "-"}</td><td>{client.email ?? "-"}</td><td>{client._count.projects}</td><td>{client._count.payments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
