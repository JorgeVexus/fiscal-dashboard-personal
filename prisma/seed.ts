import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.document.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.declaration.deleteMany();
  await prisma.module.deleteMany();
  await prisma.project.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();

  const user = await prisma.user.create({
    data: {
      email: "tu-correo@example.com",
      name: "Jorge"
    }
  });

  const acme = await prisma.client.create({
    data: {
      userId: user.id,
      name: "Acme Studio",
      businessName: "Acme Studio SA de CV",
      rfc: "ACM010101ABC",
      fiscalZipCode: "06700",
      taxRegime: "601",
      cfdiUse: "G03",
      email: "admin@acme.example",
      phone: "555-0101",
      notes: "Cliente recurrente para desarrollo web."
    }
  });

  const norte = await prisma.client.create({
    data: {
      userId: user.id,
      name: "Norte Digital",
      businessName: "Norte Digital SC",
      rfc: "NDI020202XYZ",
      fiscalZipCode: "64000",
      taxRegime: "601",
      cfdiUse: "G03",
      email: "pagos@norte.example",
      notes: "Proyecto en USD con tipo de cambio manual."
    }
  });

  const acmeProject = await prisma.project.create({
    data: {
      userId: user.id,
      clientId: acme.id,
      name: "Sitio corporativo",
      description: "Rediseño y migracion a Next.js.",
      status: "active",
      currency: "MXN",
      totalAmount: 68000,
      startDate: new Date("2026-03-01")
    }
  });

  const norteProject = await prisma.project.create({
    data: {
      userId: user.id,
      clientId: norte.id,
      name: "Dashboard comercial",
      description: "Panel de reportes internos.",
      status: "active",
      currency: "USD",
      totalAmount: 4500,
      startDate: new Date("2026-04-05")
    }
  });

  const landing = await prisma.module.create({
    data: {
      projectId: acmeProject.id,
      name: "Landing page",
      description: "Home, servicios y contacto.",
      amount: 22000,
      status: "paid",
      deliveredAt: new Date("2026-04-10")
    }
  });

  const dashboard = await prisma.module.create({
    data: {
      projectId: norteProject.id,
      name: "Panel de metricas",
      description: "Graficas y filtros principales.",
      amount: 1800,
      currency: "USD",
      status: "delivered",
      dueDate: new Date("2026-05-20")
    }
  });

  const acmePayment = await prisma.payment.create({
    data: {
      userId: user.id,
      clientId: acme.id,
      projectId: acmeProject.id,
      moduleId: landing.id,
      amount: 22000,
      currency: "MXN",
      amountMxn: 22000,
      paymentDate: new Date("2026-05-03"),
      paymentMethod: "transfer",
      bankAccount: "BBVA",
      reference: "ACME-MAY-001",
      description: "Pago landing page",
      isInvoiced: true,
      isDeclared: false
    }
  });

  await prisma.payment.create({
    data: {
      userId: user.id,
      clientId: norte.id,
      projectId: norteProject.id,
      moduleId: dashboard.id,
      amount: 1800,
      currency: "USD",
      exchangeRate: 17.2,
      amountMxn: 30960,
      paymentDate: new Date("2026-05-09"),
      paymentMethod: "wise",
      reference: "WIRE-7781",
      description: "Primer pago panel comercial",
      isInvoiced: false,
      isDeclared: false
    }
  });

  await prisma.invoice.create({
    data: {
      userId: user.id,
      clientId: acme.id,
      paymentId: acmePayment.id,
      uuid: "00000000-0000-4000-8000-000000000001",
      folio: "F-001",
      amount: 22000,
      currency: "MXN",
      issueDate: new Date("2026-05-04"),
      recipientRfc: "ACM010101ABC",
      recipientName: "Acme Studio SA de CV",
      cfdiUse: "G03",
      concept: "Servicios profesionales de desarrollo web",
      status: "issued"
    }
  });

  for (let month = 1; month <= 12; month += 1) {
    await prisma.declaration.create({
      data: {
        userId: user.id,
        year: 2026,
        month,
        incomeAmount: month === 5 ? 52960 : 0,
        estimatedIsr: month === 5 ? 794.4 : 0,
        status: month < 5 ? "filed_zero" : "pending",
        notes: month < 5 ? "Declaracion en ceros registrada." : null
      }
    });
  }

  await prisma.document.createMany({
    data: [
      {
        userId: user.id,
        relatedType: "payment",
        relatedId: acmePayment.id,
        fileName: "comprobante-acme-mayo.pdf",
        fileUrl: "local://comprobante-acme-mayo.pdf",
        fileType: "comprobante_transferencia",
        mimeType: "application/pdf",
        size: 280000,
        notes: "Comprobante del pago de landing."
      },
      {
        userId: user.id,
        relatedType: "invoice",
        relatedId: acmePayment.id,
        fileName: "factura-f001.xml",
        fileUrl: "local://factura-f001.xml",
        fileType: "factura_xml",
        mimeType: "application/xml",
        size: 12000,
        notes: "XML registrado desde SAT."
      }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
