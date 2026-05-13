import { AlertCircle, Banknote, BriefcaseBusiness, Building2, CalendarClock, CircleDollarSign, FileWarning, ReceiptText, WalletCards } from "lucide-react";
import { IncomeBarChart, StatusPieChart } from "@/components/dashboard/charts";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardData } from "@/lib/data/dashboard";
import { dateFormatter, formatMoney } from "@/lib/format";

export default async function DashboardPage() {
  const data = await getDashboardData();
  const metrics = data.metrics;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">Resumen fiscal</p>
        <h1 className="mt-2 text-3xl font-bold">Dashboard mensual</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={WalletCards} label="Ingresos del mes" value={formatMoney(metrics.monthlyIncome)} />
        <MetricCard icon={CircleDollarSign} label="ISR estimado" value={formatMoney(metrics.estimatedIsr)} hint="ISR estimado, confirmar en portal SAT." />
        <MetricCard icon={FileWarning} label="Pagos sin factura" value={String(metrics.pendingInvoices)} />
        <MetricCard icon={CalendarClock} label="Pagos sin declarar" value={String(metrics.pendingDeclarations)} />
        <MetricCard icon={ReceiptText} label="Declaracion del mes" value={metrics.declarationStatus} />
        <MetricCard icon={Banknote} label="Ingresos anuales" value={formatMoney(metrics.annualIncome)} />
        <MetricCard icon={Building2} label="Clientes activos" value={String(metrics.activeClients)} />
        <MetricCard icon={BriefcaseBusiness} label="Proyectos activos" value={String(metrics.activeProjects)} />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader><CardTitle>Ingresos por mes</CardTitle></CardHeader>
          <CardContent><IncomeBarChart data={data.incomeByMonth} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Pagos facturados</CardTitle></CardHeader>
          <CardContent><StatusPieChart data={data.invoiceStatus} /></CardContent>
        </Card>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Ingresos por cliente</CardTitle></CardHeader>
          <CardContent><IncomeBarChart data={data.incomeByClient} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Pendientes</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.pendingPayments.length === 0 ? <p className="text-sm text-muted-foreground">No hay pagos pendientes.</p> : null}
              {data.pendingPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between rounded-md border border-border p-3">
                  <div>
                    <p className="font-medium">{payment.client.name}</p>
                    <p className="text-sm text-muted-foreground">{dateFormatter.format(payment.paymentDate)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatMoney(payment.amountMxn.toNumber())}</p>
                    <p className="text-xs text-muted-foreground">{!payment.isInvoiced ? "Sin factura" : "Sin declarar"}</p>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2 rounded-md bg-muted p-3 text-sm text-muted-foreground">
                <AlertCircle className="h-4 w-4" />
                Los calculos son administrativos y deben confirmarse en SAT.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
