import { InvoiceForm } from "@/components/forms/invoice-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getClients } from "@/lib/data/clients";
import { getInvoices } from "@/lib/data/invoices";
import { getPayments } from "@/lib/data/payments";
import { dateFormatter, formatMoney } from "@/lib/format";

export default async function InvoicesPage() {
  const [clients, payments, invoices] = await Promise.all([getClients(), getPayments(), getInvoices()]);
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Facturas</h1><p className="text-muted-foreground">Registro de CFDI emitidos fuera del sistema.</p></div>
      <Card><CardHeader><CardTitle>Registrar factura</CardTitle></CardHeader><CardContent><InvoiceForm clients={clients} payments={payments} /></CardContent></Card>
      <Card><CardHeader><CardTitle>Facturas registradas</CardTitle></CardHeader><CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm"><thead className="text-muted-foreground"><tr><th className="py-2">Fecha</th><th>Cliente</th><th>Folio</th><th>UUID</th><th>Monto</th><th>Estado</th></tr></thead><tbody>
          {invoices.map((invoice) => <tr key={invoice.id} className="border-t border-border"><td className="py-3">{dateFormatter.format(invoice.issueDate)}</td><td className="font-medium">{invoice.client.name}</td><td>{invoice.folio ?? "-"}</td><td className="max-w-64 truncate">{invoice.uuid ?? "-"}</td><td>{formatMoney(invoice.amount.toNumber())}</td><td>{invoice.status}</td></tr>)}
        </tbody></table>
      </CardContent></Card>
    </div>
  );
}
