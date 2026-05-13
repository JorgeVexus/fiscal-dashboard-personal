import { prisma } from "@/lib/prisma";
import { getOwner } from "@/lib/data/owner";
import { estimateResicoIsr } from "@/lib/resico";

const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function monthRange(year: number, month: number) {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);
  return { start, end };
}

export async function getDashboardData() {
  const owner = await getOwner();
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const { start, end } = monthRange(year, month);

  const [payments, clients, projects, modules, declarations] = await Promise.all([
    prisma.payment.findMany({
      where: { userId: owner.id },
      include: { client: true },
      orderBy: { paymentDate: "desc" }
    }),
    prisma.client.findMany({ where: { userId: owner.id } }),
    prisma.project.findMany({ where: { userId: owner.id } }),
    prisma.module.findMany({ where: { project: { userId: owner.id } } }),
    prisma.declaration.findMany({ where: { userId: owner.id, year }, orderBy: { month: "asc" } })
  ]);

  const monthlyPayments = payments.filter((payment) => payment.paymentDate >= start && payment.paymentDate < end);
  const annualPayments = payments.filter((payment) => payment.paymentDate.getFullYear() === year);
  const monthlyIncome = monthlyPayments.reduce((sum, payment) => sum + payment.amountMxn.toNumber(), 0);
  const annualIncome = annualPayments.reduce((sum, payment) => sum + payment.amountMxn.toNumber(), 0);

  const incomeByMonth = monthNames.map((name, index) => {
    const total = annualPayments
      .filter((payment) => payment.paymentDate.getMonth() === index)
      .reduce((sum, payment) => sum + payment.amountMxn.toNumber(), 0);
    return { name, total };
  });

  const incomeByClient = clients.map((client) => ({
    name: client.name,
    total: payments
      .filter((payment) => payment.clientId === client.id)
      .reduce((sum, payment) => sum + payment.amountMxn.toNumber(), 0)
  }));

  const declaration = declarations.find((item) => item.month === month);

  return {
    month,
    year,
    metrics: {
      monthlyIncome,
      estimatedIsr: estimateResicoIsr(monthlyIncome),
      pendingInvoices: payments.filter((payment) => !payment.isInvoiced).length,
      pendingDeclarations: payments.filter((payment) => !payment.isDeclared).length,
      declarationStatus: declaration?.status ?? "pending",
      annualIncome,
      activeClients: clients.length,
      activeProjects: projects.filter((project) => project.status === "active").length,
      unpaidModules: modules.filter((item) => item.status !== "paid" && item.status !== "cancelled").length
    },
    incomeByMonth,
    incomeByClient,
    invoiceStatus: [
      { name: "Facturados", value: payments.filter((payment) => payment.isInvoiced).length },
      { name: "Sin factura", value: payments.filter((payment) => !payment.isInvoiced).length }
    ],
    declarations: monthNames.map((name, index) => {
      const item = declarations.find((entry) => entry.month === index + 1);
      return { name, status: item?.status ?? "pending" };
    }),
    pendingPayments: payments.filter((payment) => !payment.isInvoiced || !payment.isDeclared).slice(0, 6)
  };
}
