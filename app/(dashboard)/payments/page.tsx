import { PaymentForm } from "@/components/forms/payment-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClients } from "@/lib/data/clients";
import { getModules, getProjects } from "@/lib/data/projects";
import { getPayments } from "@/lib/data/payments";
import { dateFormatter, formatMoney } from "@/lib/format";

export default async function PaymentsPage() {
  const [clients, projects, modules, payments] = await Promise.all([getClients(), getProjects(), getModules(), getPayments()]);
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Pagos</h1><p className="text-muted-foreground">Depositos recibidos, factura y declaracion.</p></div>
      <Card><CardHeader><CardTitle>Registrar pago</CardTitle></CardHeader><CardContent><PaymentForm clients={clients} projects={projects} modules={modules} /></CardContent></Card>
      <Card><CardHeader><CardTitle>Pagos recibidos</CardTitle></CardHeader><CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm"><thead className="text-muted-foreground"><tr><th className="py-2">Fecha</th><th>Cliente</th><th>Monto</th><th>Factura</th><th>Declaracion</th><th>Referencia</th></tr></thead><tbody>
          {payments.map((payment) => <tr key={payment.id} className="border-t border-border"><td className="py-3">{dateFormatter.format(payment.paymentDate)}</td><td className="font-medium">{payment.client.name}</td><td>{formatMoney(payment.amountMxn.toNumber())}</td><td>{payment.isInvoiced ? "Si" : "Pendiente"}</td><td>{payment.isDeclared ? "Si" : "Pendiente"}</td><td>{payment.reference ?? "-"}</td></tr>)}
        </tbody></table>
      </CardContent></Card>
    </div>
  );
}
