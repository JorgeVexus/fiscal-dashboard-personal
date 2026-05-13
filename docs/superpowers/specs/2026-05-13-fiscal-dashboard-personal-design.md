# Fiscal Dashboard Personal - Design Spec

## Objetivo

Crear una plataforma personal fiscal y administrativa para una persona fisica en Mexico con ingresos asalariados y freelance bajo RESICO. El MVP centraliza clientes, proyectos, modulos, pagos, facturas emitidas externamente, declaraciones mensuales y documentos de soporte.

La app no emitira CFDI en el MVP. Solo registrara facturas creadas desde SAT u otra herramienta y permitira subir PDF/XML, comprobantes y evidencias.

## Principios del MVP

- Uso personal y privado, no multi-tenant complejo.
- Despliegue en Vercel procurando free tier.
- Desarrollo inicial rapido con Prisma + SQLite local.
- Schema compatible con Postgres para migrar despues a Neon.
- UI completa y usable desde la primera version.
- Integraciones externas preparadas, pero no bloqueantes durante desarrollo local.

## Stack

- Framework: Next.js App Router.
- Lenguaje: TypeScript.
- UI: Tailwind CSS, shadcn/ui y lucide-react.
- Datos local dev: Prisma + SQLite.
- Datos produccion: Neon Postgres mediante `DATABASE_URL`.
- Validacion: Zod.
- Graficas: Recharts.
- Auth futura: Auth.js con Google y `ALLOWED_EMAIL`.
- Archivos futuro/prod: Vercel Blob.
- Deploy: Vercel.

## Alcance De La Primera Entrega

La primera entrega implementara una app funcional local con datos persistentes en SQLite y seed de ejemplo. Debe incluir:

- Layout privado con sidebar.
- Dashboard mensual con metricas y pendientes.
- Listados y formularios CRUD base para clientes, proyectos, modulos, pagos, facturas, declaraciones y documentos.
- Prisma schema inicial con `userId` para escalar despues.
- Calculo estimado de ISR RESICO.
- Filtros basicos por mes, cliente y estado donde aplique.
- Estados vacios, loading states y manejo basico de errores.
- `.env.example` con variables necesarias para local y produccion.

La primera entrega no dependera de credenciales de Google, Neon ni Vercel Blob para funcionar localmente.

## Autenticacion

Durante desarrollo inicial se usara una proteccion simple de entorno local para no bloquear el avance por OAuth. La arquitectura dejara separada la capa de auth para migrar a Auth.js.

En produccion, el objetivo es:

- Login con Google.
- Acceso permitido solo si el email coincide con `ALLOWED_EMAIL`.
- Rutas privadas protegidas.

## Datos Y Persistencia

Prisma sera la fuente de verdad del modelo. El datasource local sera SQLite para evitar costos y friccion. El schema se mantendra compatible con Postgres evitando dependencias especificas de SQLite en la logica de negocio.

Entidades principales:

- User.
- Client.
- Project.
- Module.
- Payment.
- Invoice.
- Declaration.
- Document.

Cada entidad fiscal relevante tendra `userId` cuando aplique. Los registros no se borraran fisicamente en flujos fiscales principales; para el MVP se permitira borrar solo en desarrollo, pero la UI debe privilegiar estados.

## Flujo Principal

1. Crear cliente.
2. Crear proyecto asociado al cliente.
3. Dividir el proyecto en modulos o entregables.
4. Registrar pagos recibidos.
5. Asociar comprobantes o documentos al pago.
6. Registrar factura emitida externamente y asociarla al pago.
7. Crear o actualizar declaracion mensual.
8. Marcar pagos del mes como declarados.
9. Consultar dashboard y pendientes.

## Dashboard

El dashboard mostrara:

- Ingresos freelance del mes.
- ISR RESICO estimado.
- Pagos sin factura.
- Pagos sin declarar.
- Estado de declaracion mensual.
- Ingresos freelance anuales.
- Clientes activos.
- Proyectos activos.
- Modulos pendientes de pago.

Graficas iniciales:

- Ingresos por mes.
- Ingresos por cliente.
- Pagos facturados vs no facturados.
- Estado de declaraciones por mes.

El texto del ISR debe indicar que es una estimacion y debe confirmarse en el portal SAT.

## Archivos

En local, los documentos se registraran como metadatos con URL o ruta simulada para no depender de Blob. La capa de storage se encapsulara en `lib/storage.ts` para conectar Vercel Blob despues.

Tipos soportados:

- comprobante_transferencia.
- factura_pdf.
- factura_xml.
- linea_captura.
- acuse_sat.
- contrato.
- cotizacion.
- evidencia_entrega.
- captura_chat.
- correo.
- otro.

## Reglas De Negocio

- Un pago puede existir sin factura.
- Un pago sin factura aparece como pendiente.
- Un pago sin declaracion aparece como pendiente.
- Una factura puede asociarse a un pago.
- Al asociar factura, el pago queda marcado como facturado.
- Una declaracion mensual puede tener ingresos o ser en ceros.
- Al cerrar una declaracion, los pagos del mes pueden marcarse como declarados.
- Los calculos de impuestos son estimados y no sustituyen el calculo oficial del SAT.
- Si un pago esta en USD, se captura tipo de cambio manual y se guarda monto MXN.

## Arquitectura De Carpetas

```txt
app/
  (auth)/
  (dashboard)/
  api/
components/
  dashboard/
  forms/
  layout/
  tables/
  ui/
lib/
  auth.ts
  prisma.ts
  resico.ts
  storage.ts
  validations.ts
prisma/
  schema.prisma
  seed.ts
docs/
  superpowers/
    specs/
```

## Testing Y Verificacion

La primera entrega debe verificarse con:

- `npm run lint`.
- `npm run build`.
- Tests unitarios para `estimateResicoIsr` si se configura test runner en el setup.
- Revision manual del flujo principal en navegador local.

## Costos Y Free Tier

El proyecto debe mantenerse apto para despliegue gratuito:

- Vercel Hobby para hosting.
- Neon free tier para Postgres.
- Vercel Blob free/hobby segun limites disponibles al momento de configurar.
- Google OAuth sin costo.

La app debe funcionar localmente sin servicios pagos ni credenciales externas.

## Fuera De Alcance Inicial

- Emision directa de CFDI.
- Lectura automatica de XML CFDI.
- OCR de comprobantes.
- Importacion bancaria por CSV.
- Recordatorios por email.
- Google Drive.
- Modo contador.
- Multiusuario real.
- Reportes anuales avanzados.
