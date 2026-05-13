import { DocumentForm } from "@/components/forms/document-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDocuments } from "@/lib/data/documents";
import { dateFormatter } from "@/lib/format";

export default async function DocumentsPage() {
  const documents = await getDocuments();
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold">Documentos</h1><p className="text-muted-foreground">Biblioteca de comprobantes, XML, acuses y evidencias.</p></div>
      <Card><CardHeader><CardTitle>Registrar documento</CardTitle></CardHeader><CardContent><DocumentForm /></CardContent></Card>
      <Card><CardHeader><CardTitle>Biblioteca</CardTitle></CardHeader><CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm"><thead className="text-muted-foreground"><tr><th className="py-2">Archivo</th><th>Tipo</th><th>Relacion</th><th>Fecha</th><th>URL</th></tr></thead><tbody>
          {documents.map((document) => <tr key={document.id} className="border-t border-border"><td className="py-3 font-medium">{document.fileName}</td><td>{document.fileType ?? "-"}</td><td>{document.relatedType}</td><td>{dateFormatter.format(document.uploadedAt)}</td><td className="max-w-72 truncate">{document.fileUrl}</td></tr>)}
        </tbody></table>
      </CardContent></Card>
    </div>
  );
}
