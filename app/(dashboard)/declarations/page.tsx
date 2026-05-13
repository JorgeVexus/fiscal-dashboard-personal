import { DeclarationForm } from "@/components/forms/declaration-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDeclarations } from "@/lib/data/declarations";
import { formatMoney } from "@/lib/format";

const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

export default async function DeclarationsPage() {
  const declarations = await getDeclarations();
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Declaraciones</h1><p className="text-muted-foreground">Control mensual RESICO, incluyendo meses en ceros.</p></div>
      <Card><CardHeader><CardTitle>Guardar declaracion mensual</CardTitle></CardHeader><CardContent><DeclarationForm /></CardContent></Card>
      <Card><CardHeader><CardTitle>Calendario fiscal</CardTitle></CardHeader><CardContent className="grid gap-3 md:grid-cols-3 xl:grid-cols-4">
        {declarations.map((declaration) => (
          <div key={declaration.id} className="rounded-md border border-border p-4">
            <div className="flex items-center justify-between"><p className="font-semibold">{months[declaration.month - 1]} {declaration.year}</p><span className="text-xs font-semibold uppercase text-primary">{declaration.status}</span></div>
            <p className="mt-3 text-sm text-muted-foreground">Ingresos: {formatMoney(declaration.incomeAmount.toNumber())}</p>
            <p className="mt-1 text-sm text-muted-foreground">ISR estimado: {formatMoney(declaration.estimatedIsr.toNumber())}</p>
          </div>
        ))}
      </CardContent></Card>
    </div>
  );
}
